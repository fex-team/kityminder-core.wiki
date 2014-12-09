[⬅ ️返回主页](home)

## 命令（Command）和 API 的差别

命令和 [API](api) 的差别在于，大多数情况下，命令是要产生数据结果和操作历史的，API 只改变脑图的运行时状态。

命令可以执行、查询状态以及当前值。使用到的 API 分别是：

* `execCommand(command, args...)`
  执行指定的命令，有些命令可以带参数
* `queryCommandStatue(command)`
  查询当前命令的状态，状态分为三种：可执行（`0`）、不可执行（`-1`）、已执行（`1`）。
* `queryCommandValue(command)`
  查询当前命令的产生值，不同命令会有不同的结果。

## 命令快捷键

某些命令会有默认的快捷键，当脑图具有焦点的时候，默认快捷键会生效。比如 `Tab` 是命令 `AppendChildNode` 的快捷键。关于快捷键的使用可以参考 [shortcut](shortcut) 章节。

## 命令列表

### 速查<a name="menu"></a>

|命令|说明|
|---|---|
{% for command in commands -%}
| [{{command.command}}](#{{command.command|lower}}) | {% autoescape %}{{command.description}}{% endautoescape %} |
{% endfor %}

{% for command in commands %}
### {{ command.command }}

[⬅ 返回目录](#menu)

{{ command.description }}

{%- if command.shortcut %}

快捷键：`{{ command.shortcut }}`

{% endif %}

```js
minder.execCommand('{{ command.command }}'{% if command.param %}{% for param in command.param %}, {{ param.name}}{% endfor %}{% endif %});
```

{%- if command.param %}

#### 参数说明

参数|类型|说明
---|---|---
{%- for param in command.param -%}
{{param.name}}|`{% autoescape %}{{param.type}}{% endautoescape %}` | {% autoescape %}{{param.description}}{% endautoescape %}
{%- endfor -%}
{%- endif -%}

{%- if command.state %}
#### 状态说明

```js
var state = minder.queryCommandState('{{ command.command }}');
```

state | 说明
---|---
{%- for state in command.state -%}
{{state.value}} | {% autoescape %}{{state.description}}{% endautoescape %}
{%- endfor -%}

{%- endif -%}

{%- if command.return %}

#### 返回值

```js
var value = minder.queryCommandValue('{{ command.command }}');
```

{{ command.return }}

{%- endif -%}

{%- endfor %}