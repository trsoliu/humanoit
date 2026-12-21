import {once} from 'node:events'
import {companionServer} from '../companion/main.mjs'
import {previewHome,startEditor} from './start-editor.mjs'

process.env.HUMANOIT_EDITOR_ORIGIN=''
let companion
try{
  const launcherOnly=!previewHome()
  if(launcherOnly){
    console.warn('未配置私有角色资源，只能浏览启动页和模板。请按 docs/zh-CN.md 设置 HUMANOIT_PREVIEW_HOME 后重启。')
  }else{
    companion=companionServer()
    companion.listen(5868,'127.0.0.1')
    await once(companion,'listening')
    console.log('本地助手已启动。')
  }
  await startEditor({launcherOnly})
  console.log('请在 Chrome 或 Edge 中打开上方地址。按 Ctrl+C 停止运行。')
}catch(error){
  companion?.close()
  if(error.code==='EADDRINUSE'){
    console.error('本地助手端口 5868 已被占用。若已启动 Humanoit Companion，请使用 npm run dev 单独启动编辑器。')
  }else{
    console.error(error.message)
    console.error('请检查预览资源目录和端口设置，详见 docs/zh-CN.md。')
  }
  process.exitCode=1
}
