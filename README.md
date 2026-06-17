# 赛博宠物盲盒

一个 Vite + React + TypeScript + Tailwind CSS 的 Web 小游戏原型。

玩家每天有一次抽取赛博宠物盲盒的机会。当前宠物池包含 50 只赛博宠物。获得宠物后可以进入详情页查看稀有度、心情、亲密度，并进行起名、抚摸、换装、配色和属性查看。数据保存在浏览器 `localStorage`，每位访问者会拥有自己的本地存档。

## 本地运行

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1
```

## 验证

```powershell
npm.cmd run lint
npm.cmd run test -- --run
npm.cmd run build
```

## 部署

项目通过 GitHub Actions 部署到 GitHub Pages。推送到 `main` 分支后，工作流会执行：

```text
npm ci
npm run lint
npm run test -- --run
npm run build
```

构建产物目录为 `dist/`。
