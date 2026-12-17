export const technologyTones = {
    Kotlin: 'lavender',
    'Jetpack Compose': 'blue',
    'Material 3': 'peach',
    Room: 'mint',
    Ktor: 'primary',
    Supabase: 'mint',
} as const

export type Technology = keyof typeof technologyTones
export type ProjectTone = 'mint' | 'peach' | 'lavender' | 'blue'
export type StoreName = 'GX.store' | 'Modrinth' | 'CurseForge'

interface ProjectBase {
    id: string
    name: string
    category: string
    description: string
    image: string
}

export interface AppProject extends ProjectBase {
    kind: 'app'
    screenshot: string
    screenshotAlt?: string
    href: string
    color: ProjectTone
    stack: readonly Technology[]
}

export interface StoreProject extends ProjectBase {
    kind: 'store'
    imageAlt: string
    imageStyle: 'cover' | 'icon'
    features: string[]
    downloads: { store: StoreName; href: string }[]
    note: string
}

export type Project = AppProject | StoreProject

// Add and edit every app or store publication here. No generated data or sync step.
export const projects: Project[] = [
    {
        kind: 'app',
        id: 'app-geoweather',
        name: 'GeoWeather',
        category: 'Weather · Android',
        description:
            'A weather application with location search and weather information',
        image: '/images/icons/apps/geoweather_icon.png',
        screenshot: '/images/actions/geoweather_action.png',
        href: 'https://github.com/FreetimeMaker/GeoWeather',
        color: 'mint',
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Ktor'] as const,
    },
    {
        kind: 'app',
        id: 'app-supersmp-companion',
        name: 'SuperSMP Companion',
        category: 'Community · Android',
        description:
            'An Android companion for the SuperSMP community, with shop discovery and an interactive community map.',
        image: '/images/icons/apps/ssmpc_icon.png',
        screenshot: '/images/actions/ssmpc_action.png',
        href: 'https://github.com/FreetimeMaker/SuperSMP-Companion-App',
        color: 'peach',
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Ktor'] as const,
    },
    {
        kind: 'app',
        id: 'app-luma-store',
        name: 'Luma Store',
        category: 'App Store · Android',
        description:
            'An Android app store for browsing supported sources, viewing app details, and managing applications in one place.',
        image: '/images/icons/apps/luma_store_icon.png',
        screenshot: '/images/actions/luma_store_action.png',
        screenshotAlt:
            'Luma Store Discover tab with featured apps and categories',
        href: 'https://github.com/FreetimeMaker/Luma-Store-Android',
        color: 'lavender',
        stack: ['Kotlin', 'Jetpack Compose', 'Ktor', 'Supabase'] as const,
    },
    {
        kind: 'app',
        id: 'app-dualist',
        name: 'Dualist',
        category: 'Productivity · Android',
        description:
            'A task management application for organizing everyday work and keeping track of what needs to get done.',
        image: '/images/icons/apps/dualist_icon.png',
        screenshot: '/images/actions/dualist_action.png',
        screenshotAlt: 'Dualist with the New Task dialog open',
        href: 'https://github.com/FreetimeMaker/Dualist',
        color: 'blue',
        stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room'] as const,
    },
    {
        kind: 'store',
        id: 'modrinth-supersmp-pack',
        name: 'SuperSMP Pack',
        category: 'Minecraft modpack',
        description:
            'A Minecraft modpack for the SuperSMP server that can also be used in singleplayer.',
        image: '/images/icons/modrinth/modrinth-supersmp-pack.png',
        imageAlt: 'SuperSMP Pack Minecraft modpack icon',
        imageStyle: 'icon',
        features: ['Java Edition', 'Modpack', 'Multiplayer'],
        downloads: [
            {
                store: 'Modrinth',
                href: 'https://modrinth.com/modpack/supersmp-pack',
            },
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/modpacks/supersmp-pack',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'modrinth-a-little-bit-of-shaders-and-more',
        name: 'A little bit of Shaders and More',
        category: 'Minecraft modpack',
        description:
            'A Minecraft modpack with shaders, bridges, furniture, and additional building and gameplay features.',
        image: '/images/icons/modrinth/modrinth-a-little-bit-of-shaders-and-more.png',
        imageAlt: 'A little bit of Shaders and More Minecraft modpack icon',
        imageStyle: 'icon',
        features: ['Java Edition', 'Modpack', 'Shaders'],
        downloads: [
            {
                store: 'Modrinth',
                href: 'https://modrinth.com/modpack/a-little-bit-of-shaders-and-more',
            },
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/modpacks/a-little-bit-of-shaders-and-more',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'curseforge-1210734',
        name: 'My Fabric PVP',
        category: 'Minecraft Java mod',
        description: 'A Minecraft mod combining PvP and building.',
        image: '/images/icons/curseforge/curseforge-1210734.png',
        imageAlt: 'My Fabric PVP Minecraft Java mod icon',
        imageStyle: 'icon',
        features: ['Java Edition'],
        downloads: [
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/mc-mods/my-fabric-pvp-mod',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'curseforge-972165',
        name: 'Ultimate Vampirism',
        category: 'Minecraft modpack',
        description:
            'A Minecraft modpack featuring Vampirism and an add-on for it.',
        image: '/images/icons/curseforge/curseforge-972165.png',
        imageAlt: 'Ultimate Vampirism Minecraft modpack icon',
        imageStyle: 'icon',
        features: ['Modpack'],
        downloads: [
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/modpacks/ultimate-vampirism',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'curseforge-972325',
        name: 'The Secret Rooms',
        category: 'Minecraft modpack',
        description:
            'A Minecraft modpack with secret rooms where you can hide from friends while still seeing them.',
        image: '/images/icons/curseforge/curseforge-972325.png',
        imageAlt: 'The Secret Rooms Minecraft modpack icon',
        imageStyle: 'icon',
        features: ['Modpack'],
        downloads: [
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/modpacks/the-secret-rooms-mod',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'curseforge-972637',
        name: 'Quests for Servers',
        category: 'Minecraft modpack',
        description:
            'A Minecraft modpack with a quest book for creating quests you can save on your server.',
        image: '/images/icons/curseforge/curseforge-972637.png',
        imageAlt: 'Quests for Servers Minecraft modpack icon',
        imageStyle: 'icon',
        features: ['Modpack'],
        downloads: [
            {
                store: 'CurseForge',
                href: 'https://www.curseforge.com/minecraft/modpacks/quests-for-servers',
            },
        ],
        note: 'For Minecraft Java Edition. Check the required game version and loader on the store page.',
    },
    {
        kind: 'store',
        id: 'gx-bt4nfu',
        name: 'Freetime Makers Austria mod',
        category: 'Opera GX mod',
        description: 'This is a mod about the country Austria in europe.',
        image: '/images/icons/operagx/freetime-makers-austria-mod.png',
        imageAlt: 'Freetime Makers Austria mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/bt4nfu/freetime-makers-austria-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-08w3io',
        name: 'Freetime Makers bark mod',
        category: 'Opera GX mod',
        description: 'No animals were harmed by making this mod.',
        image: '/images/icons/operagx/freetime-makers-bark-mod.png',
        imageAlt: 'Freetime Makers bark mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/08w3io/freetime-makers-bark-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-777adj',
        name: 'Freetime Makers Benedikt mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about about my school. NOTE: This mod has no music and the sound is in german.',
        image: '/images/icons/operagx/freetime-makers-benedikt-mod.png',
        imageAlt: 'Freetime Makers Benedikt mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/777adj/freetime-makers-benedikt-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-3dr754',
        name: 'Freetime Makers BMW mod',
        category: 'Opera GX mod',
        description: 'This mod is for a friend who likes BMW.',
        image: '/images/icons/operagx/freetime-makers-bmw-mod.png',
        imageAlt: 'Freetime Makers BMW mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/3dr754/freetime-makers-bmw-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-tnw9eb',
        name: 'Freetime Makers Dieci mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about about an italian Pizzeria in Switzerland.',
        image: '/images/icons/operagx/freetime-makers-dieci-mod.png',
        imageAlt: 'Freetime Makers Dieci mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/tnw9eb/freetime-makers-dieci-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-pyw2w8',
        name: 'Freetime Makers Fortnite mod',
        category: 'Opera GX mod',
        description:
            'This is a mod for my Friend who wanted that i make this mod.',
        image: '/images/icons/operagx/freetime-makers-fortnite-mod.png',
        imageAlt: 'Freetime Makers Fortnite mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/pyw2w8/freetime-makers-fortnite-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-4e3j90',
        name: 'Freetime Makers Germany mod',
        category: 'Opera GX mod',
        description: 'This is a mod about the country Germany in europe.',
        image: '/images/icons/operagx/freetime-makers-germany-mod.png',
        imageAlt: 'Freetime Makers Germany mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/4e3j90/freetime-makers-germany-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-ksbe6j',
        name: 'Freetime Makers Roman Gods mod',
        category: 'Opera GX mod',
        description: 'This is a mod about Roman Gods.',
        image: '/images/icons/operagx/freetime-makers-roman-gods-mod.png',
        imageAlt: 'Freetime Makers Roman Gods mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/ksbe6j/freetime-makers-roman-gods-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-6wv7uv',
        name: 'Freetime Makers Spider-Gwen mod',
        category: 'Opera GX mod',
        description: 'This is a mod about Spider-Gwen.',
        image: '/images/icons/operagx/freetime-makers-spider-gwen-mod.png',
        imageAlt: 'Freetime Makers Spider-Gwen mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/6wv7uv/freetime-makers-spider-gwen-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-8otgz0',
        name: 'Freetime Makers Switzerland',
        category: 'Opera GX mod',
        description: 'This is a mod about the country Switzerland in Europe.',
        image: '/images/icons/operagx/freetime-makers-switzerland.png',
        imageAlt: 'Freetime Makers Switzerland Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/8otgz0/freetime-makers-switzerland/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-ip3ok2',
        name: 'Freetime Makers Weird mod',
        category: 'Opera GX mod',
        description: 'This is a mod for a friend who wanted that i make it.',
        image: '/images/icons/operagx/freetime-makers-weird-mod.png',
        imageAlt: 'Freetime Makers Weird mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/ip3ok2/freetime-makers-weird-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-h91yf4',
        name: 'resithegoldens Bavaria mod',
        category: 'Opera GX mod',
        description: 'This is a mod for my brother who lives in Bavaria.',
        image: '/images/icons/operagx/resithegoldens-bavaria-mod.png',
        imageAlt: 'resithegoldens Bavaria mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/h91yf4/resithegoldens-bavaria-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-q2h082',
        name: 'resithegoldens Brazil mod',
        category: 'Opera GX mod',
        description:
            'This mod is for a friend who wanted that i make this mod.',
        image: '/images/icons/operagx/resithegoldens-brazil-mod.png',
        imageAlt: 'resithegoldens Brazil mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/q2h082/resithegoldens-brazil-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-4kqfol',
        name: 'resithegoldens Czechia mod',
        category: 'Opera GX mod',
        description: 'This mod is about the country Czechia in europe.',
        image: '/images/icons/operagx/resithegoldens-czechia-mod.png',
        imageAlt: 'resithegoldens Czechia mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/4kqfol/resithegoldens-czechia-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-dst4lp',
        name: 'resithegoldens Disasters mod',
        category: 'Opera GX mod',
        description: 'This is a mod about Natural Disasters.',
        image: '/images/icons/operagx/resithegoldens-disasters-mod.png',
        imageAlt: 'resithegoldens Disasters mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/dst4lp/resithegoldens-disasters-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-fcsyns',
        name: 'resithegoldens ICT mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about the ICT-scouts/Campus in Switzerland.',
        image: '/images/icons/operagx/resithegoldens-ict-mod.png',
        imageAlt: 'resithegoldens ICT mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/fcsyns/resithegoldens-ict-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-y906oa',
        name: 'resithegoldens Italy mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about the country Italy in europe. I make this mod because i like the italian food.',
        image: '/images/icons/operagx/resithegoldens-italy-mod.png',
        imageAlt: 'resithegoldens Italy mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/y906oa/resithegoldens-italy-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-qpm8h3',
        name: 'resithegoldens Lethal mod',
        category: 'Opera GX mod',
        description: 'This is a mod for a friend who wanted that i make it.',
        image: '/images/icons/operagx/resithegoldens-lethal-mod.png',
        imageAlt: 'resithegoldens Lethal mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/qpm8h3/resithegoldens-lethal-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-auiygz',
        name: 'resithegoldens meow mod',
        category: 'Opera GX mod',
        description:
            'This is my first mod for Opera GX, so please leave a comment if you liked it and No animals were harmed while making this meowsome soundpack and Good background music for work and more. (I recommend that you only use the music because it will deactivate other mods you have downloaded)',
        image: '/images/icons/operagx/resithegoldens-meow-mod.png',
        imageAlt: 'resithegoldens meow mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/auiygz/resithegoldens-meow-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-awnpzw',
        name: 'resithegoldens Muri mod',
        category: 'Opera GX mod',
        description:
            'This is a mod for a boy who lives in Muri and wanted that i make this mod.',
        image: '/images/icons/operagx/resithegoldens-muri-mod.png',
        imageAlt: 'resithegoldens Muri mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/awnpzw/resithegoldens-muri-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-kekdlm',
        name: 'resithegoldens Naruto mod',
        category: 'Opera GX mod',
        description: 'This mod is for a friend who wanted that i make it.',
        image: '/images/icons/operagx/resithegoldens-naruto-mod.png',
        imageAlt: 'resithegoldens Naruto mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/kekdlm/resithegoldens-naruto-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-r9wbw8',
        name: 'resithegoldens PewDiePie mod',
        category: 'Opera GX mod',
        description: 'This is a mod about the YouTuber PewDiePie.',
        image: '/images/icons/operagx/resithegoldens-pewdiepie-mod.png',
        imageAlt: 'resithegoldens PewDiePie mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/r9wbw8/resithegoldens-pewdiepie-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-e6wud6',
        name: 'resithegoldens Phone mod',
        category: 'Opera GX mod',
        description: 'This is a mod about Phones.',
        image: '/images/icons/operagx/resithegoldens-phone-mod.png',
        imageAlt: 'resithegoldens Phone mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/e6wud6/resithegoldens-phone-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-t5wp3y',
        name: 'resithegoldens portugal mod',
        category: 'Opera GX mod',
        description:
            'This is an for a friend who wanted that i make this mod about the country in europe named portugal',
        image: '/images/icons/operagx/resithegoldens-portugal-mod.png',
        imageAlt: 'resithegoldens portugal mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/t5wp3y/resithegoldens-portugal-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-qwpz1e',
        name: 'resithegoldens Powerpuff mod',
        category: 'Opera GX mod',
        description: 'This is a mod for a girl who wanted that i make it.',
        image: '/images/icons/operagx/resithegoldens-powerpuff-mod.png',
        imageAlt: 'resithegoldens Powerpuff mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/qwpz1e/resithegoldens-powerpuff-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-lioa0s',
        name: 'resithegoldens Skyline mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about the Nissan Skyline GT-R R34 from 2 Fast 2 Furious.',
        image: '/images/icons/operagx/resithegoldens-skyline-mod.png',
        imageAlt: 'resithegoldens Skyline mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/lioa0s/resithegoldens-skyline-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-qdcv00',
        name: 'resithegoldens Spain mod',
        category: 'Opera GX mod',
        description: 'This is a mod about the country Spain in europe.',
        image: '/images/icons/operagx/resithegoldens-spain-mod.png',
        imageAlt: 'resithegoldens Spain mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/qdcv00/resithegoldens-spain-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-rwh0ki',
        name: 'resithegoldens stadtdachs mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about the filming company stadtdachs gmbh in Switzerland.',
        image: '/images/icons/operagx/resithegoldens-stadtdachs-mod.png',
        imageAlt: 'resithegoldens stadtdachs mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/rwh0ki/resithegoldens-stadtdachs-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-lejffd',
        name: 'resithegoldens Supra mod',
        category: 'Opera GX mod',
        description:
            'This is a mod about the Toyota Supra MK4 from the Fast and the Furious.',
        image: '/images/icons/operagx/resithegoldens-supra-mod.png',
        imageAlt: 'resithegoldens Supra mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/lejffd/resithegoldens-supra-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
    {
        kind: 'store',
        id: 'gx-hduhnx',
        name: 'resithegoldens Vampire mod',
        category: 'Opera GX mod',
        description: 'This is a mod about Vampires.',
        image: '/images/icons/operagx/resithegoldens-vampire-mod.png',
        imageAlt: 'resithegoldens Vampire mod Opera GX mod icon',
        imageStyle: 'icon',
        features: ['Browser customization', 'Opera GX'],
        downloads: [
            {
                store: 'GX.store',
                href: 'https://store.gx.me/mods/hduhnx/resithegoldens-vampire-mod/',
            },
        ],
        note: 'Requires Opera GX. Open the store listing for installation and supported features.',
    },
]

export const appProjects = projects.filter(
    (project): project is AppProject => project.kind === 'app'
)
export const storeProjects = projects.filter(
    (project): project is StoreProject => project.kind === 'store'
)

export const technologies = [
    ['Kotlin', 'kt', 'lavender'],
    ['Java', 'java', 'peach'],
    ['C#', 'cs', 'lavender'],
    ['HTML', 'html', 'peach'],
    ['CSS', 'css', 'blue'],
    ['Git', 'git', 'mint'],
    ['GitHub', 'gh', 'primary'],
    ['GitLab', 'gitlab', 'peach'],
    ['Linux', 'linux', 'mint'],
]

export const links = [
    [
        'Luma Store',
        'Discover and submit applications',
        'https://luma.free-time.me',
    ],
    [
        'Repositories',
        'Use my F-Droid, APT, YUM or Maven Repository',
        'https://repo.free-time.me',
    ],
    ['Blog', 'Development notes and updates', 'https://blog.free-time.me'],
    [
        'Documentation',
        'Guides and project resources',
        'https://docs.free-time.me',
    ],
    [
        'All API dashboard',
        'Dashboard for All API and more',
        'https://dashboard.free-time.me',
    ],
    [
        'Cat Clicker',
        'Web Clicker Game that is all about Cats',
        'https://cat.free-time.me',
    ],
]
