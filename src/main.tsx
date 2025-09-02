import React from "react"
import ReactDOM from "react-dom/client"

import { App, ConfigProvider } from "antd"
import "dayjs/locale/zh-cn"
import { Index } from "./app"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ConfigProvider>
    <App>
      <Index />
    </App>
  </ConfigProvider>
)
