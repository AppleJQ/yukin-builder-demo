// block 其实也就是我们所说的物料
export type BasicBlockType = 'heroTitle' | 'view' | 'chart' | 'quote' | 'image'
export type ExtraBlockType = 'button' | 'form' | 'notes'

export type BlockType = BasicBlockType | ExtraBlockType

// 基础 block 协议
export interface BaseBlockInfo {
    id: string
    label: string
}

const heroTitleBlockAlign = ['left', 'center', 'right'] as const
type HeroTitleBlockAlign = (typeof heroTitleBlockAlign)[number]

export interface HeroTitleBlockInfo extends BaseBlockInfo {
    type: 'heroTitle'
    props: {
        align: HeroTitleBlockAlign
    }
}

/**
 * 定义类型的时候，到底是用继承还是组合
 */
export type IdProtocol = {
    id: string
}
export type LabelProtocol = {
    label: string
}
export type BaseBlockProtocol = IdProtocol & LabelProtocol

export type HeroTitleBlockProtocol = BaseBlockProtocol & {
    type: 'heroTitle'
    props: {
        align: HeroTitleBlockAlign
    }
}
