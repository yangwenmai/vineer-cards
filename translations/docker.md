# 【译文】五页讲 Docker -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127307360804958616
原帖正文「Docker in five pages」，5 张图，每张 1854×2400。发布于 2026-11-30 15:42（亚洲/上海）。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py），不用 AI 绘图。

## 标题与页脚

- 橙底标题 chip 统一为「Docker」，后半句用全角冒号：「：它为什么存在 / ：image / ：运行容器 / ：网络与 Compose / ：交付到生产」。
- 页脚「五页讲 Docker · By Vineer」+「n / 5」。署名是按 Mai 的规定加的，原图没有。

## 需要 Mai 看的取舍

1. 按交稿要求，image、Dockerfile、Compose、Docker、命令和参数保留英文。所以第 2 页标题写成「Docker：image」，正文也统一用 image，不用「镜像」。如果希望标题和其他页一样全是中文，可改成「：镜像」。
2. container 译「容器」。volume、registry 保留英文；第一次讲 registry 时用「registry 是 image 存放的地方」。bind mount 译「绑定挂载（bind mount）」。
3. 第 1 页「works on my machine」译成「在我机器上能跑」，没有把这句英文原样留在图上。
4. 「megabytes, not gigabytes」写成「MB，不是 GB」。
5. 第 1 页示意图里 Hypervisor 未译；「Host OS kernel, shared」译「共享的宿主机内核」。
6. 第 3 页示意图箭头「run」保留英文，「mounts」译「挂载」。
7. 第 5 页小标题「Where Kubernetes comes in」译「Kubernetes 在这里出场」。
8. 「Pin real versions」译「钉死具体版本」，偏运维口语。

## 对照

| 原文 | 译文 |
|---|---|
| Docker on why it exists | Docker：它为什么存在 |
| What Docker does | Docker 做什么 |
| Image vs container | image 和容器 |
| Containers are not virtual machines | 容器不是虚拟机 |
| Linux underneath | 底层是 Linux |
| Where you'll meet it | 你会在哪里碰到它 |
| Docker on images | Docker：image |
| A Dockerfile is the recipe | Dockerfile 就是菜谱 |
| Images are stacks of layers | image 是一层层叠起来的 |
| Order matters for the cache | 顺序影响缓存 |
| Image layers | image 的层 |
| your code / installed packages / dependency list / base image | 你的代码 / 已安装的包 / 依赖清单 / 基础 image |
| rebuilt / cached | 重建 / 缓存 |
| Pick a small base image | 选小的基础 image |
| Tags name versions | 标签用来标明版本 |
| Docker on running containers | Docker：运行容器 |
| One container, one job | 一个容器，一件事 |
| Isolation comes from the kernel | 隔离来自内核 |
| Containers forget, volumes remember | 容器会忘，volume 会记得 |
| writable layer / gone when removed | 可写层 / 删除即消失 |
| survives removal | 删除后仍在 |
| Treat containers as disposable | 把容器当成一次性的 |
| Commands you'll use daily | 日常会用到的命令 |
| Docker on networking and Compose | Docker：网络与 Compose |
| Containers get their own network | 容器有自己的网络 |
| Publish ports to reach them | 发布端口才能从外面访问 |
| Containers find each other by name | 容器靠名字找到彼此 |
| Compose runs the whole app | Compose 把整个应用跑起来 |
| Compose network | Compose 网络 |
| listens on 3000 | 监听 3000 端口 |
| Docker on shipping to production | Docker：交付到生产 |
| Registries store images | 仓库用来存放 image |
| Multi-stage builds keep images small | 多阶段构建让 image 保持小巧 |
| Build stage / Final image / Registry | 构建阶段 / 最终 image / registry |
| copy app / push | 复制应用 / 推送 |
| Build for the right CPU | 按正确的 CPU 来构建 |
| Security basics | 安全基础 |
| Where Kubernetes comes in | Kubernetes 在这里出场 |
| Docker in five pages | 五页讲 Docker · By Vineer |
