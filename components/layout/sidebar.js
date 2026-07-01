import Link from 'next/link'
import Image from 'next/image'
import { useRef } from 'react'
import ProfileBlock from './profile-block'
import IconStack from '../ui/icon-stack'
import { LinkIcon } from '../ui/link'
import { ChevronRight } from '../ui/chevron-right'
import { actionIcon, navIcon, socialIcon } from '../ui/icon-paths'

const socialLinks = [
    [socialIcon('google-scholar.svg'), 'https://scholar.google.com', 20, 'icon-unify-color'],
    [actionIcon('cv.png'), '...', 24, 'icon-unify-color'],
    [socialIcon('github.svg'), 'https://github.com/lonely0710', 20, 'icon-unify-color'],
    // Examples for future links:
    // [socialIcon('huggingface.svg'), 'https://huggingface.co/your-name', 22, 'icon-unify-color'],
    // [socialIcon('linkedin.svg'), 'https://www.linkedin.com/in/your-name', 18, 'icon-unify-color'],
    // [socialIcon('zhihu.svg'), 'https://www.zhihu.com/people/your-name', 18, 'icon-unify-color'],
    // [socialIcon('rednote.svg'), 'https://www.xiaohongshu.com/user/profile/your-id', 22, 'icon-unify-color'],
    // [socialIcon('bilibili.svg'), 'https://space.bilibili.com/your-id', 20, 'icon-unify-color'],
    // [socialIcon('instagram.svg'), 'https://www.instagram.com/your-name', 20, 'icon-unify-color'],
    // [socialIcon('x.svg'), 'https://x.com/your-name', 20, 'icon-unify-color'],
]

const navItems = [
    { title: 'HOME', mobileTitle: 'HOME', url: '/', image: navIcon('home.svg'), iconClass: 'h-4 w-4 md:h-[18px] md:w-[18px]' },
    { title: 'PAPER', mobileTitle: 'PAPER', url: '/paper', image: navIcon('paper.svg'), iconClass: 'h-[19px] w-[19px] md:h-[19px] md:w-[19px]' },
    { title: 'PROJ', mobileTitle: 'PROJ', url: '/project', image: navIcon('project.svg'), iconClass: 'h-[19px] w-[19px] md:h-[19px] md:w-[19px]' },
    { title: 'BLOG', mobileTitle: 'BLOG', url: 'https://blog.ylonely.cn', image: navIcon('blog.svg'), iconClass: 'h-4 w-4 md:h-[18px] md:w-[18px]' },
]

function SocialLinks() {
    return (
        <IconStack
            divclass="flex mx-auto w-fit items-center gap-4 md:gap-6"
            imgclass="p-0"
            size="22"
            icon_links={socialLinks}
        />
    )
}

function SidebarNav() {
    return (
        <div className="mx-auto mb-5 grid w-full max-w-md grid-cols-4 gap-1 px-3 pt-4 sm:gap-2 md:mb-0 md:block md:w-[170px] md:px-0 md:translate-x-5 md:pt-0">
            {navItems.map((item) => (
                <SidebarNavItem {...item} key={item.title + item.url} />
            ))}
        </div>
    )
}

function SidebarNavItem({ title, mobileTitle, url, image, iconClass }) {
    const iconRef = useRef(null)
    const Icon = title === 'BLOG' ? LinkIcon : ChevronRight
    const mainIconClass = title === 'PAPER' ? 'nav-paper-icon' : 'icon-unify-color nav-main-icon'
    const paperIconClass = title === 'PAPER' ? 'icon-unify-color' : ''
    const displayTitle = mobileTitle ?? title
    const titleChars = displayTitle.split('')

    return (
        <div className="min-w-0 md:my-5 md:w-[170px]">
            <Link
                className="group/nav-link profile-name relative flex h-9 min-w-0 items-center gap-2 px-0.5 py-1 pl-2 text-slate-400 no-underline transition-colors hover:text-slate-700 focus-visible:text-slate-700 md:h-auto md:gap-2 md:px-0 md:py-0 md:text-slate-400 md:font-semibold"
                href={url}
                onMouseEnter={() => iconRef.current?.startAnimation?.()}
                onMouseLeave={() => iconRef.current?.stopAnimation?.()}
                onFocus={() => iconRef.current?.startAnimation?.()}
                onBlur={() => iconRef.current?.stopAnimation?.()}
            >
                <span className="nav-hover-bar" aria-hidden="true" />
                <span className="grid min-w-0 grid-cols-[1rem_minmax(0,5ch)_0.75rem] items-center gap-x-0.5 md:grid-cols-[1.25rem_minmax(0,5ch)_1rem] md:gap-x-2">
                    <span className={`inline-flex h-4 w-4 shrink-0 items-center justify-center md:h-[17px] md:w-[17px] ${title === 'HOME' || title === 'BLOG' ? 'h-[15px] w-[15px]' : ''} ${title === 'PAPER' || title === 'PROJ' ? 'md:h-[19px] md:w-[19px]' : ''}`}>
                        <Image src={image} height={20} width={20} className={`${iconClass} ${paperIconClass} ${mainIconClass} object-contain`} alt="" />
                    </span>
                    <span
                        className="profile-name nav-title inline-flex w-[5ch] items-center justify-between whitespace-nowrap text-xs font-semibold leading-none tracking-normal md:w-[5.2ch] md:text-base md:leading-normal"
                        aria-label={displayTitle}
                    >
                        <span aria-hidden="true" className="inline-flex w-full items-center justify-between">
                            {titleChars.map((char, index) => (
                                <span key={`${title}-${index}`} className="inline-block">
                                    {char}
                                </span>
                            ))}
                        </span>
                        <span className="sr-only">{displayTitle}</span>
                    </span>
                    <span aria-hidden="true" className="nav-hover-icon">
                        <Icon ref={iconRef} className="nav-hover-glyph text-slate-300" size={14} />
                    </span>
                </span>
            </Link>
        </div>
    )
}

export default function Sidebar() {
    return (
        <div className="mx-auto w-fit">
            <ProfileBlock />
            <SocialLinks />
            <SidebarNav />
        </div>
    )
}
