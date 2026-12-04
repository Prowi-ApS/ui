import { createApp } from "vue"
import InlineFrameFixture from "./InlineFrameFixture.vue"

function mount(root: HTMLElement) {
  createApp(InlineFrameFixture).mount(root)
}

export { mount }
