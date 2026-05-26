import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutView from '@/views/AboutView.vue'

describe('AboutView', () => {
  it('renders page title', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    expect(wrapper.find('h1').text()).toBe('关于页面')
  })

  it('renders tech stack section with 6 tech items', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    const techItems = wrapper.findAll('.tech-item')
    expect(techItems).toHaveLength(6)
  })

  it('renders useCounter composable demo', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    const counterDemo = wrapper.find('.counter-demo')
    expect(counterDemo.exists()).toBe(true)
    expect(wrapper.find('.count-label').text()).toBe('当前计数:')
  })

  it('renders counter action buttons', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    const actionButtons = wrapper.findAll('.counter-actions .sm-wc-button')
    expect(actionButtons).toHaveLength(3)
  })

  it('renders integration steps section', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    expect(wrapper.find('.integration-steps').exists()).toBe(true)
    const steps = wrapper.findAll('.integration-steps li')
    expect(steps).toHaveLength(3)
  })

  it('has about container with correct class', () => {
    const wrapper = mount(AboutView, {
      global: {
        stubs: {
          'sm-wc-button': {
            template: '<button class="sm-wc-button"><slot></slot></button>',
            props: ['type', 'size']
          },
          'my-card': {
            template: '<div class="my-card"><h3 v-if="heading">{{ heading }}</h3><slot></slot></div>',
            props: ['heading', 'subheading', 'width']
          }
        }
      }
    })
    
    expect(wrapper.find('.about').exists()).toBe(true)
  })
})
