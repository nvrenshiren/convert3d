import React, { useCallback, useRef, useState } from "react"

import { InboxOutlined } from "@ant-design/icons"
import { Button, Card, Flex, Space, theme, Typography, Upload, UploadProps } from "antd"
import "dayjs/locale/zh-cn"
import { ConvertFiles } from "./lib/convertFiles"
import { Grow } from "@whzhuke/components"
const { Dragger } = Upload
const { useToken } = theme
const fileType = [
  ".amf",
  ".3ds",
  ".ac",
  ".ase",
  ".assbin",
  ".b3d",
  ".bvh",
  ".collada",
  ".dxf",
  ".csm",
  ".hmp",
  ".iqm",
  ".lwo",
  ".lws",
  ".md2",
  ".md3",
  ".md5",
  ".mdc",
  ".mdl",
  ".nff",
  ".ndo",
  ".off",
  ".obj",
  ".ogre",
  ".opengex",
  ".ply",
  ".ms3d",
  ".cob",
  ".blend",
  ".xgl",
  ".fbx",
  ".q3d",
  ".q3bsp",
  ".sib",
  ".smd",
  ".stl",
  ".3d",
  ".x",
  ".gltf",
  ".3mf",
  ".mmd",
  ".glb"
]
const converType = ["obj", "ply", "glb", "dae", "fbx", "stl", "gltf", "usdz"]
export const Index = () => {
  const { token } = useToken()
  const convertFiles = useRef(new ConvertFiles())
  const [file, setFile] = useState<File | null>(null)
  const customRequest = useCallback<Required<UploadProps>["customRequest"]>(async options => {
    const file = options.file as File
    setFile(file)
  }, [])
  const back = useCallback(() => {
    setFile(null)
  }, [])
  const convert = useCallback(
    (key: string) => async () => {
      if (!!file) {
        const fix = { glb: "glb2", gltf: "gltf2", dae: "collada" }
        const type = fix[key] || key
        const data = await convertFiles.current.convertFiles([file], type)
        const i = URL.createObjectURL(data.blob)
        const o = document.createElement("a")
        o.href = i
        o.download = data.fileName
        setTimeout(() => {
          o.click()
        }, 500)
      }
    },
    [file]
  )
  return (
    <>
      <Grow in={!file} unmountOnExit>
        <Flex gap={10}>
          <div style={{ width: "50%" }}>
            <Dragger accept={fileType.join(",")} customRequest={customRequest} showUploadList={false}>
              <Space direction="vertical">
                <InboxOutlined style={{ color: token.colorPrimary, fontSize: 30 }} />
                <Typography.Text type="secondary">点击或将文件拖拽到此区域进行上传</Typography.Text>
              </Space>
            </Dragger>
          </div>
          <div style={{ width: "50%" }}>
            <Card title={<Typography.Text type="secondary" strong={false} children="推荐格式" />}>
              <Flex gap={10} wrap>
                {fileType.map(key => {
                  return (
                    <Upload accept={key} key={key} customRequest={customRequest} showUploadList={false}>
                      <Button>{key}</Button>
                    </Upload>
                  )
                })}
              </Flex>
            </Card>
          </div>
        </Flex>
      </Grow>
      <Grow in={!!file} unmountOnExit>
        <Card title={<Typography.Text type="secondary" strong={false} children="推荐格式" />} extra={<Button onClick={back}>返回</Button>}>
          <Flex gap={10} wrap>
            {converType.map(key => {
              return (
                <Button key={key} onClick={convert(key)}>
                  {key}
                </Button>
              )
            })}
          </Flex>
        </Card>
      </Grow>
    </>
  )
}
