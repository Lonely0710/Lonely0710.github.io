import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from '../ui/chevron-right'
import { socialIcon } from '../ui/icon-paths'
import { projectBrandIcons, projectIconGroups, projectIconGroupsById } from './project-icons'

function TechIcon({ iconKey, compact = false }) {
    const icon = projectBrandIcons[iconKey]
    if (!icon) return null
    const iconSize = compact ? 14 : 16

    return (
        <span
            title={icon.label}
            aria-label={icon.label}
            className="inline-flex shrink-0 items-center justify-center"
            style={{ height: iconSize, width: iconSize }}
        >
            <Image
                src={icon.src}
                height={iconSize}
                width={iconSize}
                style={{ height: iconSize, width: iconSize }}
                className="object-contain"
                alt=""
            />
        </span>
    )
}

function TechGroup({ label, Icon, keys, techSet, compact = false }) {
    const visibleKeys = keys.filter((key) => techSet.has(key))
    if (visibleKeys.length === 0) return null

    return (
        <div className={`flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200/70 bg-slate-50/80 ${compact ? 'px-1.5 py-0.5' : 'px-2 py-1'}`}>
            <span className={`profile-name inline-flex items-center gap-1 ${compact ? 'text-[0.55rem]' : 'text-[0.58rem]'} leading-none text-slate-500`}>
                <Icon className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
                {label}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1">
                {visibleKeys.map((key) => (
                    <TechIcon iconKey={key} compact={compact} key={key} />
                ))}
            </span>
        </div>
    )
}

function PlatformBlock({ group, techSet }) {
    const visibleKeys = group.keys.filter((key) => techSet.has(key))
    if (visibleKeys.length === 0) return null

    return (
        <div className="mt-2 flex max-w-full flex-col items-center gap-1 overflow-hidden">
            <span className="profile-name inline-flex items-center gap-1 rounded-full border border-slate-200/70 bg-slate-50/80 px-1.5 py-0.5 text-[0.55rem] leading-none text-slate-500">
                <group.Icon className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
                {group.label}
            </span>
            <span className="inline-flex items-center justify-center gap-1.5">
                {visibleKeys.map((key) => (
                    <TechIcon iconKey={key} compact key={key} />
                ))}
            </span>
        </div>
    )
}

export default function ProjectCard ({post, show_abstract=false, divclass="flex flex-col md:flex-row items-center", titleclass="font-serif font-semibold italic text-sm mb-1 text-slate-500", abstract_class="text-xs md:text-sm text-slate-700 line-clamp-5", dateclass="text-xs text-slate-700", imgsize=120}) {
    const coverpath = post.coverpath
    const post_link = post.link?.github
    const tech = post.tech || []
    const techSet = new Set(tech)
    const builtGroup = projectIconGroupsById.built
    const platformGroup = projectIconGroupsById.platforms
    const stackGroup = projectIconGroupsById.stack
    const githubLink = post_link ? (
        <Link
            href={post_link}
            aria-label={`${post.title} GitHub repository`}
            className="group/github relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-transparent no-underline transition-colors duration-150 hover:bg-slate-100"
        >
            <Image src={socialIcon('github.svg')} height={16} width={16} className="h-4 w-4 object-contain" alt="" />
            <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 text-slate-500 opacity-0 transition-opacity duration-150 group-hover/github:opacity-100" size={14} />
        </Link>
    ) : null

    return (
        <div className="min-w-0">
            <div className="flex min-w-0 items-start lg:hidden">
                <div className="mr-3 flex w-[88px] shrink-0 flex-col items-center sm:w-[96px]">
                    <Image src={coverpath} height={imgsize} width={imgsize} className="h-16 w-16 object-contain sm:h-20 sm:w-20" alt=""/>
                    {platformGroup ? <PlatformBlock group={platformGroup} techSet={techSet} /> : null}
                </div>
                <div className="min-w-0 flex-1">
                    <div className={`${titleclass} break-words`}>{post.title}</div>
                    <div className={`${dateclass} flex items-center gap-2`}>
                        <span className="shrink-0">{post.date}</span>
                        {githubLink}
                    </div>
                    <div className={`${dateclass} break-words`}>{post.description}</div>
                    <div className="mt-2 flex min-w-0 flex-wrap items-start gap-x-3 gap-y-1.5">
                        {builtGroup ? <TechGroup {...builtGroup} techSet={techSet} compact /> : null}
                        {stackGroup ? <TechGroup {...stackGroup} techSet={techSet} compact /> : null}
                    </div>
                </div>
            </div>

            <div className="hidden lg:block">
                <div className={divclass}>
                    <Image src={coverpath} height={imgsize} width={imgsize} className="h-[84px] w-[84px] shrink-0 object-contain xl:h-20 xl:w-20" alt=""/>
                    <div className="min-w-0 flex-1 md:ml-3">
                        <div className={titleclass}>{post.title}</div>
                        <div className={`${dateclass} flex items-center gap-2`}>
                            <span>{post.date}</span>
                            {githubLink}
                        </div>
                        <div className={dateclass}>{post.description}</div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
                            {projectIconGroups.map(({ label, Icon, keys }) => {
                                return <TechGroup label={label} Icon={Icon} keys={keys} techSet={techSet} key={label} />
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
