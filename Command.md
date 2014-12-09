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

### 速查

|命令|说明|
|---|---|
| [AppendChildNode](#AppendChildNode) | 添加子节点到选中的节点中 |
| [AppendSiblingNode](#AppendSiblingNode) | 添加选中的节点的兄弟节点 |
| [Arrange](#Arrange) | 调整选中节点的位置 |
| [ArrangeDown](#ArrangeDown) | 向下调整选中节点的位置 |
| [ArrangeUp](#ArrangeUp) | 向上调整选中节点的位置 |
| [Background](#Background) | 设置选中节点的背景颜色 |
| [Bold](#Bold) | 加粗选中的节点 |
| [Camera](#Camera) | 设置当前视野的中心位置到某个节点上 |
| [ClearStyle](#ClearStyle) | 移除选中节点的样式，包括字体、字号、粗体、斜体、背景色、字体色 |
| [Copy](#Copy) | 复制当前选中的节点 |
| [CopyStyle](#CopyStyle) | 拷贝选中节点的当前样式，包括字体、字号、粗体、斜体、背景色、字体色 |
| [Cut](#Cut) | 剪切当前选中的节点 |
| [EditNode](#EditNode) | 编辑选中的节点 |
| [Expand](#Expand) | 展开当前选中的节点，保证其可见 |
| [ExpandToLevel](#ExpandToLevel) | 展开脑图到指定的层级 |
| [FontFamily](#FontFamily) | 设置选中节点的字体 |
| [FontSize](#FontSize) | 设置选中节点的字体大小 |
| [ForeColor](#ForeColor) | 设置选中节点的字体颜色 |
| [Hand](#Hand) | 切换抓手状态，抓手状态下，鼠标拖动将拖动视野，而不是创建选区 |
| [HyperLink](#HyperLink) | 为选中的节点添加超链接 |
| [Image](#Image) | 为选中的节点添加图片 |
| [Italic](#Italic) | 加斜选中的节点 |
| [Layout](#Layout) | 设置选中节点的布局<br>允许使用的布局可以使用 `kityminder.Minder.getLayoutList()` 查询 |
| [Move](#Move) | 指定方向移动当前视野 |
| [Note](#Note) | 设置节点的备注信息 |
| [Paste](#Paste) | 粘贴已复制的节点到每一个当前选中的节点上 |
| [PasteStyle](#PasteStyle) | 粘贴已拷贝的样式到选中的节点上，包括字体、字号、粗体、斜体、背景色、字体色 |
| [Priority](#Priority) | 设置节点的优先级信息 |
| [Progress](#Progress) | 设置节点的进度信息（添加一个进度小图标） |
| [Redo](#Redo) | 重做下一步已回退的操作 |
| [RemoveNode](#RemoveNode) | 移除选中的节点 |
| [ResetLayout](#ResetLayout) | 重设选中节点的布局，如果当前没有选中的节点，重设整个脑图的布局 |
| [Resource](#Resource) | 设置节点的资源标签 |
| [Template](#Template) | 设置当前脑图的模板 |
| [Theme](#Theme) | 设置当前脑图的主题 |
| [Undo](#Undo) | 回退上一步操作 |
| [Zoom](#Zoom) | 缩放当前的视野到一定的比例（百分比） |
| [ZoomIn](#ZoomIn) | 放大当前的视野到下一个比例等级（百分比） |
| [ZoomOut](#ZoomOut) | 缩小当前的视野到上一个比例等级（百分比） |



### AppendChildNode

添加子节点到选中的节点中

```js
minder.execCommand('AppendChildNode', textOrData);
```

#### 参数说明

参数|类型|说明
---|---|---
textOrData|`string|object` | 要插入的节点的文本或数据

#### 状态说明

```js
var state = minder.queryCommandState('AppendChildNode');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### AppendSiblingNode

添加选中的节点的兄弟节点

```js
minder.execCommand('AppendSiblingNode', textOrData);
```

#### 参数说明

参数|类型|说明
---|---|---
textOrData|`string|object` | 要添加的节点的文本或数据

#### 状态说明

```js
var state = minder.queryCommandState('AppendSiblingNode');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Arrange

调整选中节点的位置

```js
minder.execCommand('Arrange', index);
```

#### 参数说明

参数|类型|说明
---|---|---
index|`number` | 调整后节点的新位置

#### 状态说明

```js
var state = minder.queryCommandState('Arrange');
```

state | 说明
---|---
0 | 当前选中了具有相同父亲的节点
-1 | 其它情况

### ArrangeDown

向下调整选中节点的位置

快捷键：`Alt + Down`



```js
minder.execCommand('ArrangeDown');
```
#### 状态说明

```js
var state = minder.queryCommandState('ArrangeDown');
```

state | 说明
---|---
0 | 当前选中了具有相同父亲的节点
-1 | 其它情况

### ArrangeUp

向上调整选中节点的位置

快捷键：`Alt + Up`



```js
minder.execCommand('ArrangeUp');
```
#### 状态说明

```js
var state = minder.queryCommandState('ArrangeUp');
```

state | 说明
---|---
0 | 当前选中了具有相同父亲的节点
-1 | 其它情况

### Background

设置选中节点的背景颜色

```js
minder.execCommand('Background', color);
```

#### 参数说明

参数|类型|说明
---|---|---
color|`string` | 表示颜色的字符串

#### 状态说明

```js
var state = minder.queryCommandState('Background');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('Background');
```

如果只有一个节点选中，返回已选中节点的背景颜色；否则返回 &#39;mixed&#39;。


### Bold

加粗选中的节点

快捷键：`Ctrl + B`



```js
minder.execCommand('Bold');
```
#### 状态说明

```js
var state = minder.queryCommandState('Bold');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点
1 | 当前已选中的节点已加粗

### Camera

设置当前视野的中心位置到某个节点上

```js
minder.execCommand('Camera', focusNode, duration);
```

#### 参数说明

参数|类型|说明
---|---|---
focusNode|`kityminder.MinderNode` | 要定位的节点
duration|`number` | 设置视野移动的动画时长（单位 ms），设置为 0 不使用动画

#### 状态说明

```js
var state = minder.queryCommandState('Camera');
```

state | 说明
---|---
0 | 始终可用

### ClearStyle

移除选中节点的样式，包括字体、字号、粗体、斜体、背景色、字体色

```js
minder.execCommand('ClearStyle');
```
#### 状态说明

```js
var state = minder.queryCommandState('ClearStyle');
```

state | 说明
---|---
0 | 当前有选中的节点，并且至少有一个设置了至少一种样式
-1 | 其它情况

### Copy

复制当前选中的节点

快捷键：`Ctrl + C`



```js
minder.execCommand('Copy');
```
#### 状态说明

```js
var state = minder.queryCommandState('Copy');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### CopyStyle

拷贝选中节点的当前样式，包括字体、字号、粗体、斜体、背景色、字体色

```js
minder.execCommand('CopyStyle');
```
#### 状态说明

```js
var state = minder.queryCommandState('CopyStyle');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Cut

剪切当前选中的节点

快捷键：`Ctrl + X`



```js
minder.execCommand('Cut');
```
#### 状态说明

```js
var state = minder.queryCommandState('Cut');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### EditNode

编辑选中的节点

```js
minder.execCommand('EditNode');
```
#### 状态说明

```js
var state = minder.queryCommandState('EditNode');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Expand

展开当前选中的节点，保证其可见

```js
minder.execCommand('Expand', justParents);
```

#### 参数说明

参数|类型|说明
---|---|---
justParents|`bool` | 是否只展开到父亲<br>* `false` - （默认）保证选中的节点以及其子树可见<br>* `true` - 只保证选中的节点可见，不展开其子树

#### 状态说明

```js
var state = minder.queryCommandState('Expand');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### ExpandToLevel

展开脑图到指定的层级

```js
minder.execCommand('ExpandToLevel', level);
```

#### 参数说明

参数|类型|说明
---|---|---
level|`number` | 指定展开到的层级，最少值为 1。

#### 状态说明

```js
var state = minder.queryCommandState('ExpandToLevel');
```

state | 说明
---|---
0 | 一直可用

### FontFamily

设置选中节点的字体

```js
minder.execCommand('FontFamily', family);
```

#### 参数说明

参数|类型|说明
---|---|---
family|`string` | 表示字体的字符串

#### 状态说明

```js
var state = minder.queryCommandState('FontFamily');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('FontFamily');
```

返回首个选中节点的字体


### FontSize

设置选中节点的字体大小

```js
minder.execCommand('FontSize', size);
```

#### 参数说明

参数|类型|说明
---|---|---
size|`number` | 字体大小（px）

#### 状态说明

```js
var state = minder.queryCommandState('FontSize');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('FontSize');
```

返回首个选中节点的字体大小


### ForeColor

设置选中节点的字体颜色

```js
minder.execCommand('ForeColor', color);
```

#### 参数说明

参数|类型|说明
---|---|---
color|`string` | 表示颜色的字符串

#### 状态说明

```js
var state = minder.queryCommandState('ForeColor');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('ForeColor');
```

如果只有一个节点选中，返回已选中节点的字体颜色；否则返回 &#39;mixed&#39;。


### Hand

切换抓手状态，抓手状态下，鼠标拖动将拖动视野，而不是创建选区

```js
minder.execCommand('Hand');
```
#### 状态说明

```js
var state = minder.queryCommandState('Hand');
```

state | 说明
---|---
0 | 当前不是抓手状态
1 | 当前是抓手状态

### HyperLink

为选中的节点添加超链接

```js
minder.execCommand('HyperLink', url, title);
```

#### 参数说明

参数|类型|说明
---|---|---
url|`string` | 超链接的 URL，设置为 null 移除
title|`string` | 超链接的说明

#### 状态说明

```js
var state = minder.queryCommandState('HyperLink');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('HyperLink');
```

返回首个选中节点的超链接信息，JSON 对象： `{url: url, title: title}`


### Image

为选中的节点添加图片

```js
minder.execCommand('Image', url, title);
```

#### 参数说明

参数|类型|说明
---|---|---
url|`string` | 图片的 URL，设置为 null 移除
title|`string` | 图片的说明

#### 状态说明

```js
var state = minder.queryCommandState('Image');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('Image');
```

返回首个选中节点的图片信息，JSON 对象： `{url: url, title: title}`


### Italic

加斜选中的节点

快捷键：`Ctrl + I`



```js
minder.execCommand('Italic');
```
#### 状态说明

```js
var state = minder.queryCommandState('Italic');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点
1 | 当前已选中的节点已加斜

### Layout

设置选中节点的布局&lt;br&gt;允许使用的布局可以使用 `kityminder.Minder.getLayoutList()` 查询

```js
minder.execCommand('Layout', name);
```

#### 参数说明

参数|类型|说明
---|---|---
name|`string` | 布局的名称，设置为 null 则使用继承或默认的布局

#### 状态说明

```js
var state = minder.queryCommandState('Layout');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点


#### 返回值

```js
var value = minder.queryCommandValue('Layout');
```

返回首个选中节点的布局名称


### Move

指定方向移动当前视野

```js
minder.execCommand('Move', dir, duration);
```

#### 参数说明

参数|类型|说明
---|---|---
dir|`string` | 移动方向<br>取值为 'left'，视野向左移动一半<br>取值为 'right'，视野向右移动一半<br>取值为 'up'，视野向上移动一半<br>取值为 'down'，视野向下移动一半
duration|`number` | 视野移动的动画时长（单位 ms），设置为 0 不使用动画

#### 状态说明

```js
var state = minder.queryCommandState('Move');
```

state | 说明
---|---
0 | 始终可用

### Note

设置节点的备注信息

```js
minder.execCommand('Note', note);
```

#### 参数说明

参数|类型|说明
---|---|---
note|`string` | 要设置的备注信息，设置为 null 则移除备注信息

#### 状态说明

```js
var state = minder.queryCommandState('Note');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Paste

粘贴已复制的节点到每一个当前选中的节点上

快捷键：`Ctrl + V`



```js
minder.execCommand('Paste');
```
#### 状态说明

```js
var state = minder.queryCommandState('Paste');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### PasteStyle

粘贴已拷贝的样式到选中的节点上，包括字体、字号、粗体、斜体、背景色、字体色

```js
minder.execCommand('PasteStyle');
```
#### 状态说明

```js
var state = minder.queryCommandState('PasteStyle');
```

state | 说明
---|---
0 | 当前有选中的节点，并且已经有复制的样式
-1 | 当前没有选中的节点，或者没有复制的样式

### Priority

设置节点的优先级信息

```js
minder.execCommand('Priority', value);
```

#### 参数说明

参数|类型|说明
---|---|---
value|`number` | 要设置的优先级（添加一个优先级小图标）<br>取值为 0 移除优先级信息；<br>取值为 1 - 9 设置优先级，超过 9 的优先级不渲染

#### 状态说明

```js
var state = minder.queryCommandState('Priority');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Progress

设置节点的进度信息（添加一个进度小图标）

```js
minder.execCommand('Progress', value);
```

#### 参数说明

参数|类型|说明
---|---|---
value|`number` | 要设置的进度<br>取值为 0 移除进度信息；<br>取值为 1 表示未开始；<br>取值为 2 表示完成 1/8；<br>取值为 3 表示完成 2/8；<br>取值为 4 表示完成 3/8；<br>其余类推，取值为 9 表示全部完成

#### 状态说明

```js
var state = minder.queryCommandState('Progress');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### Redo

重做下一步已回退的操作

```js
minder.execCommand('Redo');
```
#### 状态说明

```js
var state = minder.queryCommandState('Redo');
```

state | 说明
---|---
0 | 当前有可重做的内容
-1 | 当前没有可重做的内容

### RemoveNode

移除选中的节点

```js
minder.execCommand('RemoveNode');
```
#### 状态说明

```js
var state = minder.queryCommandState('RemoveNode');
```

state | 说明
---|---
0 | 当前有选中的节点
-1 | 当前没有选中的节点

### ResetLayout

重设选中节点的布局，如果当前没有选中的节点，重设整个脑图的布局

```js
minder.execCommand('ResetLayout');
```
#### 状态说明

```js
var state = minder.queryCommandState('ResetLayout');
```

state | 说明
---|---
0 | 始终可用


#### 返回值

```js
var value = minder.queryCommandValue('ResetLayout');
```

返回首个选中节点的布局名称


### Resource

设置节点的资源标签

```js
minder.execCommand('Resource', resource);
```

#### 参数说明

参数|类型|说明
---|---|---
resource|`Array<string>` | 要设置的资源列表，设置为空清除节点的资源标签


#### 返回值

```js
var value = minder.queryCommandValue('Resource');
```

返回当前选中节点中包含的资源（数组）


### Template

设置当前脑图的模板

```js
minder.execCommand('Template', name);
```

#### 参数说明

参数|类型|说明
---|---|---
name|`string` | 模板名称<br>允许使用的模板可以使用 `kityminder.Minder.getTemplateList()` 查询

#### 状态说明

```js
var state = minder.queryCommandState('Template');
```

state | 说明
---|---
0 | 始终可用


#### 返回值

```js
var value = minder.queryCommandValue('Template');
```

返回当前的模板名称


### Theme

设置当前脑图的主题

```js
minder.execCommand('Theme', name);
```

#### 参数说明

参数|类型|说明
---|---|---
name|`string` | 主题名称<br>允许使用的主题可以使用 `kityminder.Minder.getThemeList()` 查询

#### 状态说明

```js
var state = minder.queryCommandState('Theme');
```

state | 说明
---|---
0 | 始终可用


#### 返回值

```js
var value = minder.queryCommandValue('Theme');
```

返回当前的主题名称


### Undo

回退上一步操作

```js
minder.execCommand('Undo');
```
#### 状态说明

```js
var state = minder.queryCommandState('Undo');
```

state | 说明
---|---
0 | 当前有可回退的内容
-1 | 当前没有可回退的内容

### Zoom

缩放当前的视野到一定的比例（百分比）

```js
minder.execCommand('Zoom', value);
```

#### 参数说明

参数|类型|说明
---|---|---
value|`number` | 设置的比例，取值 100 则为原尺寸

#### 状态说明

```js
var state = minder.queryCommandState('Zoom');
```

state | 说明
---|---
0 | 始终可用

### ZoomIn

放大当前的视野到下一个比例等级（百分比）

快捷键：`=`



```js
minder.execCommand('ZoomIn');
```
#### 状态说明

```js
var state = minder.queryCommandState('ZoomIn');
```

state | 说明
---|---
0 | 如果当前脑图的配置中还有下一个比例等级
-1 | 其它情况

### ZoomOut

缩小当前的视野到上一个比例等级（百分比）

快捷键：`-`



```js
minder.execCommand('ZoomOut');
```
#### 状态说明

```js
var state = minder.queryCommandState('ZoomOut');
```

state | 说明
---|---
0 | 如果当前脑图的配置中还有上一个比例等级
-1 | 其它情况
