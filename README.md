# Subsurface Web

> this app is mainly a playground for experimenting with remix.run@v3 and their new concepts

For a realworld usecase i picked a divelog app. Subsurface for instance is an desktop app only, the mobile apps are bloody outdated. The divelog Website is probably hella legacy (lots of php code smashed together). So i thought we not try to rewrite a basic mvp using an alpha version of a new web framework. What could possibly go wrong?

This repo is based on this https://github.com/remix-run/remix/tree/main/demos/bookstore

lets explore :)

## tasks

- [ ] integrate vite + vitest
- [x] properly integrate tailwind (poormans solution for now)
- [x] Upload Divelogs Data (storing them in sqlite)
  - [x] `.fit` files
  - [ ] other raw formats
- [ ] display dive data
- [ ] auth
- [ ] all the other fancy stuff
