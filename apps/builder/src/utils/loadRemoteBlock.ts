import { h } from 'vue'

// import type { BlockType } from '../types/block'

export const loadRemoteBlock = async (/* type: BlockType */) => {
    return new Promise((resolve) => {
        fetch('https://cnodejs.org/api/v1/topics', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((res) => {
                return res.json()
            })
            .then((data) => {
                const { content } = data.data[0]
                console.log('🚀 ~ .then ~ content:', content)
                // 从基本模板到 vue 组件，需要做什么？
                /**
                 * <div>123123</div>
                 */
                // h 函数 转为 vnode
                // 写一个对于 content 部分逻辑的解析
                const component = h('div', { ref: 'heyiRef' }, content)
                resolve(component)
            })
    })
}
