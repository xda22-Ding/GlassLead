# 家和玻璃 MVP

这是一个面向家庭住宅玻璃公司的中文演示应用，用来测试软件是否能帮助提升询盘转化和销售跟进效率。

## 功能

- 官网落地页：展示窗户更换、淋浴房玻璃、玻璃栏杆、玻璃维修等服务
- 在线报价表单：收集服务类型、尺寸、地址、电话、邮箱、现场照片
- 管理后台：查看全部线索并更新阶段
- 阶段管理：`New`、`Contacted`、`Quoted`、`Won`、`Lost`
- 示例数据：首次启动会自动写入几条演示线索
- 本地文件上传：图片会保存到 `public/uploads`
- 简单存储：使用 SQLite，本地数据库文件位于 `storage/glasslead.db`

## 本地启动

1. 安装依赖：

```bash
npm install
```

2. 启动开发环境：

```bash
npm run dev
```

3. 打开浏览器访问：

- 官网首页：[http://localhost:3000](http://localhost:3000)
- 管理后台：[http://localhost:3000/admin](http://localhost:3000/admin)

## 演示数据说明

- 应用首次读取数据库时，会自动创建 `storage/glasslead.db`
- 如果数据库为空，会自动写入几条示例询盘数据
- 新提交的报价请求也会写入同一个 SQLite 数据库
- 上传的现场图片会保存在 `public/uploads`

## 重置演示环境

如果想清空数据重新演示，可以删除以下内容后重新启动：

```bash
rm -f storage/glasslead.db
rm -f public/uploads/*
touch public/uploads/.gitkeep
touch storage/.gitkeep
```

## 技术栈

- Next.js App Router
- TypeScript
- SQLite + `better-sqlite3`
- Tailwind CSS
