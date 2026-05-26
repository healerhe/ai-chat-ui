import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ComponentsView from '@/views/ComponentsView.vue'

describe('ComponentsView', () => {
  it('renders page title', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    expect(wrapper.find('h1').text()).toBe('组件示例')
  })

  it('renders button section', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    expect(wrapper.findAll('.section h2')[0].text()).toContain('按钮组件')
  })

  it('renders card section', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    expect(wrapper.findAll('.section h2')[1].text()).toContain('卡片组件')
  })

  it('renders config options for button', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    const configLabels = wrapper.findAll('.config-label')
    expect(configLabels.length).toBeGreaterThan(0)
  })

  it('renders config options for card', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    const cardConfigSection = wrapper.findAll('.config-group')[1]
    expect(cardConfigSection.exists()).toBe(true)
  })

  it('has components view container with correct class', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    expect(wrapper.find('.components-view').exists()).toBe(true)
  })

  it('initial button type is primary', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    // Access via vm for script setup components
    expect((wrapper.vm as any).selectedType).toBe('primary')
  })

  it('initial card heading is correct', () => {
    const wrapper = mount(ComponentsView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button" :disabled="disabled" :class="type"><slot></slot></button>',
            props: ['type', 'size', 'loading', 'disabled']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot><slot name="footer"></slot></div>',
            props: ['heading', 'subheading', 'width', 'shadow', 'hoverable']
          }
        }
      }
    })
    
    expect((wrapper.vm as any).cardHeading).toBe('卡片标题')
  })
})
