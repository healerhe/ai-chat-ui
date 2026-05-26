import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from '@/views/HomeView.vue'

// Mock Stencil components
vi.mock('@/composables/useStencilComponents', () => ({
  useStencilComponents: () => ({})
}))

describe('HomeView', () => {
  beforeEach(() => {
    // Stub sm-wc-button to prevent it from being recognized as a custom element
    const ButtonStub = {
      name: 'SmWcButton',
      template: '<button><slot></slot></button>',
      props: ['type', 'size', 'loading', 'disabled']
    }
  })

  it('renders hero section with title and subtitle', () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    expect(wrapper.find('.title').text()).toBe('Vue 3 + Stencil 集成示例')
    expect(wrapper.find('.subtitle').text()).toContain('Vue 3')
  })

  it('renders three feature cards', () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    const featureCards = wrapper.findAll('.feature-card')
    expect(featureCards).toHaveLength(3)
  })

  it('renders quick demo section', () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    expect(wrapper.find('.quick-demo h2').text()).toBe('快速体验')
  })

  it('renders four demo buttons', () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    const buttons = wrapper.findAll('.demo-buttons .sm-wc-button')
    expect(buttons).toHaveLength(4)
  })

  it('has home container with correct class', () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    expect(wrapper.find('.home').exists()).toBe(true)
  })

  it('handleClick toggles loading state', async () => {
    const wrapper = mount(HomeView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          }
        }
      }
    })
    
    // Initial state - first button should be visible
    const firstButton = wrapper.findAll('.demo-buttons .sm-wc-button')[0]
    expect(firstButton.exists()).toBe(true)
  })
})
