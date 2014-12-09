/**
 * @fileOverview
 *
 * Mog API Generator
 *
 * @author: techird
 * @copyright: Baidu FEX, 2014
 */

/* global require: true */

var fs = require('fs');
var swig = require('swig');

var source = '../../km-core/src';
var commandDocumentInfo = {
    tpl: '_command.tpl',
    output: '../Command.md'
};
var apiDocumentInfo = {
    tpl: '_api.tpl',
    output: '../API.md'
};

// 代码扫描结果
var allBlock = [];
var topBlock = {
    'command': [],
    'class': []
};
var arrayAnnotions = {
    'param': true
};
var annotationFilter = {
    'example': tidyCode,
    'param': resolveParam,
    'state': resolveState,
    'description': escapeCell
};

// 分析代码
new BlockProcessor().process(source, topBlock, allBlock, arrayAnnotions);

topBlock.command.sort(function(a, b) {
    return a.command < b.command ? -1 : 1;
});

var renderedCommandDocument = swig.renderFile(commandDocumentInfo.tpl, { commands: topBlock.command } );
fs.writeFileSync(commandDocumentInfo.output, renderedCommandDocument);
console.log(new Date(), 'Command.md generated.');

//console.log(JSON.stringify(topBlock, '\n', 4));
//console.log(JSON.stringify(allBlock, '\n', 4));


function BlockProcessor() {
    var _source, _topBlock, _allBlock, _arrayAnnotions, _annotationFilter;

    this.process = process;

    function process(source, topBlock, allBlock, arrayAnnotions, annotationFilter) {
        _source = source;
        _topBlock = topBlock;
        _allBlock = allBlock;
        _arrayAnnotions = arrayAnnotions;
        _annotationFilter = annotationFilter;

        var filelist = readFileList(_source);
        filelist.forEach(processFile);
    }

    function readFileList(source) {
        var filelist = [];
        var list = fs.readdirSync(source).map(function(name) {
            var path = source + '/' + name;
            return {
                name: name,
                path: path,
                isDir: fs.statSync(path).isDirectory()
            };
        });
        list.forEach(function(item) {
            if (item.isDir) {
                filelist = filelist.concat(readFileList(item.path));
            } else if (item.name.split('.').pop().indexOf(['js']) != -1) {
                filelist.push(item.path);
            }
        });
        return filelist;
    }

    function processFile(path) {
        var content = fs.readFileSync(path, {encoding: 'utf8'});
        processBlock(content);
    }

    function processBlock(content) {
        content.replace(/\/\*\*[\s\S]+?\*\//g, function(block) {
            block = block.replace(/^[\ \t]*\/?\*+\/?[\ \t]*/gm, '');
            block = resolveBlock(block);
            for (var annotation in _topBlock) {
                if (annotation in block) {
                    _topBlock[annotation].push(block);
                }
            }
            _allBlock.push(block);
        });
    }

    function resolveBlock(block) {
        var resolved = {};
        block.replace(/@(\w+)\s*?([\s\S]*?(?=^\s*@)|[\s\S]*)/gm, function(match, name, value) {
            value = value ? value.trim() : true;
            if (name in annotationFilter) {
                value = annotationFilter[name](value);
            }
            if (name in _arrayAnnotions) {
                if (resolved[name]) {
                    resolved[name].push(value);
                }
                else {
                    resolved[name] = [value];
                }
            } else {
                resolved[name] = value;
            }
        });
        return resolved;
    }

}

function tidyCode(code) {
    var test = /^(\ *)```/m.exec(code);
    if (test) {
        return code.replace(new RegExp('^\\ {' + test[1].length + '}', 'gm'), '');
    }
    return code;
}

function resolveParam(param) {
    /\{([^\}]+)\}\s*(\S+)\s+([^]+)/.test(param);
    return {
        name: RegExp.$2,
        type: RegExp.$1,
        description: escapeCell(RegExp.$3)
    };
}

function resolveState(state) {
    var stateList = [];
    state.replace(/^(.+?)\s*\:\s*(.+?)$/gm, function(line, value, description) {
        stateList.push({
            value: value,
            description: escapeCell(description)
        });
    });
    return stateList;
}

function escapeCell(text) {
    return String(text).replace(/\n/g, '<br>').replace(/\|/g, '&#124;');
}


// var api = generateApi();

// common = fs.readFileSync(common, { encoding: 'utf8' });
// api = common.replace('{section:widgets}', api);
// fs.writeFileSync(output, api);
// console.log(format('喵~：mog api generated: "{0}"!', output));

// function format(tpl) {
//     var params = [].slice.call(arguments, 1);
//     return String(tpl).replace(/\{(\d+)\}/g, function(origin, index) {
//         return params[+index] || origin;
//     });
// }

function generateApi() {
    var map = {};

    topBlock['@widget'].forEach(function(declare) {
        map[declare.widget] = declare;
    });

    ['config', 'style', 'method'].forEach(scan);

    function scan(type) {
        topBlock['@' + type].forEach(function(declare) {
            var widget = map[declare['for']];
            if (widget) {
                add(widget, type, declare);
            }
        });
    }

    function add(widget, type, declare) {
        var declares = (widget[type + 's'] = widget[type + 's'] || []);
        declares.push(declare);
    }

    // json => gfm
    function convert(widgets) {
        var lines = [];

        widgets.forEach(generateWidget);

        function escapeCell(text) {
            return String(text).replace(/\n/g, '<br>').replace(/\|/g, '&#124;');
        }

        function generateWidget(widget) {
            generateTitle(widget);
            generateDescription(widget);
            generateConfig(widget);
            generateStyle(widget);
            generateMethod(widget);
        }

        function generateTitle(widget) {
            lines.push(format('## {0}', widget.name || widget.widget));
            lines.push('');
        }

        function generateDescription(widget) {
            lines.push(widget.description);
            lines.push('');
            if (widget.example) {
                lines.push('### 示例');
                lines.push('');
                lines.push(widget.example);
                lines.push('');
            }
        }

        function generateConfig(widget) {

            function paramLine(config) {
                return config.param.map(function(param) {
                    return param.replace(/\{([^\}]+)\}\s*(\S+)\s+([^]+)/, function(origin, type, name, desc) {
                        return format('| {0} | `{1}` | {2} |',
                            name, type, escapeCell(desc));
                    });
                });
            }

            if (widget.configs) {
                lines.push('### 配置');
                lines.push('');
                lines.push('|配置名|类型|说明|');
                lines.push('|-----|---|---|');
                widget.configs.forEach(function(config) {
                    lines = lines.concat(paramLine(config));
                });
                lines.push('');
            }
        }

        function generateStyle(widget) {
            function styleLine(style) {
                return format('| {0} | `{1}` | {2} |',
                    style.style, style.type, escapeCell(style.description));
            }

            if (widget.styles) {
                lines.push('### 样式');
                lines.push('');
                lines.push('|样式名|类型|说明|');
                lines.push('|-----|---|----|');
                lines = lines.concat(widget.styles.map(styleLine));
                lines.push('');
            }
        }

        function generateMethod(widget) {
            return widget;
        }
        return lines.join('\n');
    }
    //console.log(JSON.stringify(topBlock['@widget'], '\n', 4));
    return convert(topBlock['@widget']);
}
