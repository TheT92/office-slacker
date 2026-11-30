# 一起来摸鱼 · 摸鱼大作战（Office Slacker）

1 名狮子老板 + 4 名小动物员工的竖屏对局小游戏（主推手机）：员工溜去打印室 / 茶水间 / 天台 / 厕所摸鱼，把口袋里的钱存回工位；老板查房抓人。四个角色各有主动 + 被动技能，每 30 秒一轮随机事件，还有头名悬赏、捣乱道具和原创背景音乐。3D 卡通画面（three.js），也可切回经典 2D。所有图形与声音都由代码生成，无外部素材。

> 2.7.0 起只保留「摸鱼大作战」，原来的闯关模式已删除（代码在 git 历史 2.6.3 及以前）。

## 运行
- 直接双击 `index.html`（无需服务器、无需构建）。
- 在线试玩（GitHub Pages）：https://thet92.github.io/office-slacker/
- URL 参数：`?role=boss` 直接当老板，`?gfx=2d` 临时用经典 2D 画面，`?debug` 显示调试信息。

## 操作
- 手机：点哪走哪，底部按钮出门 / 回工位、放技能、用道具。
- 电脑：点击或 WASD / 方向键移动；空格 出门 / 回工位 / 准备好了；E 员工技能；Q 用道具；1/2/3 选卡片或放老板技能；M 静音；P / Esc 暂停。按钮上不写快捷键，但键盘照样能用。
- 标题页可选 AI 老板难度（简单 / 普通 / 困难），右上角喇叭开关音效；暂停菜单可切换「画面：3D / 经典」、开关背景音乐。

## 测试
```
npm test                                      # 等价于 node --test，需要 Node 18+，无需 npm install
node tools/arena-sim.js 200 --difficulty=all  # 平衡模拟（老板胜率、各性格存款、房间占比……）
```

## 目录
```
index.html            游戏入口（普通 script 标签加载）
src/arena/            config 地图房间 / path 寻路 / bossai AI 老板 / empai AI 员工 / skills 技能与升级 / supply 补给 / events 随机事件 / match 对局逻辑 / app 流程 / render 画面（界面 + 经典 2D 场景）/ world3d 3D 场景和角色模型 / view3d 3D 画面层 / main 输入与主循环
src/render/           theme（配色、描边风格）、sprites（2D 动物/老板/道具绘制）
src/audio.js          WebAudio 合成音效与背景音乐
lib/three.min.js      three.js r159 单文件版（MIT，见 lib/THREE-LICENSE.txt）
tests/                Node 自动化测试
tools/                arena-sim 平衡模拟、music-demo 音乐小样
docs/                 DESIGN / TESTING / CHANGELOG
```
