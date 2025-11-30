import { renderToWebStream } from 'vue/server-renderer'
import { createApp } from './main'
export async function render(_url: string) {

  const { app, router } = createApp()
  try {
    await router.push(_url)
    await router.isReady();
    const ctx = {}
    const stream = renderToWebStream(app, ctx)

    return { stream }
  } catch (err) {
    console.log(err);
  }
}
