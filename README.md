# literal-lines

在 UTF-8 文本中按字面搜索，输出原始行号和内容。搜索 C++ 时，两个加号都必须出现。区分大小写，忽略文件开头的 BOM，保留正文中的 BOM。

需要 Node.js 20 或更新版本，无需 npm install。在项目目录运行

    node lines.mjs "C++" example.txt

输出

    1: 学习 C++
    3: C++ 入门

用法为 node lines.mjs "关键词" "文件路径"。关键词不能为空或跨行。退出码 0 表示匹配，1 表示无匹配，2 表示参数或读取错误。程序一次读入整个文件，适合普通大小的文本。

## 验证

    node --test lines.test.mjs

在 Windows、Node.js v24.24.0 下通过 9 项测试。前 5 项用 node:test 复现上游核心行为，后 4 项验证组合功能。未运行上游完整的 AVA、类型和代码风格检查。

## 上游来源

下列两个项目均由 Sindre Sorhus 发布，采用 MIT 许可证。vendor 中保留了各自的许可证和未经修改的 index.js，仅将文件改名为 .mjs。搜索命令和集成测试为本仓库新增。

- [strip-bom 5.0.0](https://github.com/sindresorhus/strip-bom/tree/c691ec5724be8bb61e9df269a2577fcba41353f7) 去掉开头的 BOM。
- [escape-string-regexp 5.0.0](https://github.com/sindresorhus/escape-string-regexp/tree/a7f7dabaf336bda98d2166848af15d9168b10bcf) 转义搜索词中的正则特殊字符。
