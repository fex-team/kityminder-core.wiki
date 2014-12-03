[⬅ ️返回主页](home)

# 脑图命令

命令和 [API](api) 的差别在于命令是要产生数据结果和操作历史的，API 只改变脑图的运行时状态。

命令可以执行、查询状态、查询当前值。使用到的 API 分别是：

* `execCommand(command, args...)`
  执行指定的命令，有些命令可以带参数
* `queryCommandStatue(command)`
  查询当前命令的状态，状态分为三种：可执行（`0`）、不可执行（`-1`）、已执行（`1`）。
* `queryCommandValue(command)`
  查询当前命令的产生值，不同命令会有不同的结果。