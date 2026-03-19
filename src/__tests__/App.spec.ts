import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'
import router from '../router'

describe('App', () => {
  it('renders the route content', async () => {
    await router.push('/productos/nuevo')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.text()).toContain('Registrar producto')
    expect(wrapper.text()).toContain('Nuevo producto')
  })
})
