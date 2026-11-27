import { useState } from 'react'
import { motion } from 'framer-motion'
import useMediaQuery from '../../hooks/useMediaQuery'
import Img from './Img'

/** Image panels that expand on hover/tap. The copy sits directly on the photo behind a soft faded overlay. */
export default function AccordionGallery({ items }) {
  const [active, setActive] = useState(0)
  const vertical = useMediaQuery('(max-width: 1023px)')

  return (
    <div className={`flex gap-3 ${vertical ? 'flex-col' : 'h-[26rem] flex-row'}`}>
      {items.map((p, i) => {
        const open = active === i
        const Icon = p.Icon
        return (
          <motion.article
            key={p.title}
            onMouseEnter={() => !vertical && setActive(i)}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            animate={vertical ? { height: open ? 300 : 72 } : { flexGrow: open ? 5 : 1 }}
            transition={{ type: 'spring', stiffness: 170, damping: 26 }}
            style={vertical ? undefined : { flexBasis: 0 }}
            className="relative cursor-pointer overflow-hidden rounded-2xl text-white outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Img src={p.img} w={1000} className="absolute inset-0 h-full w-full" />
            <div
              aria-hidden
              className={`absolute inset-0 transition-opacity duration-500 ${open ? 'bg-gradient-to-t from-[#1b1740]/75 via-[#1b1740]/25 to-transparent' : 'bg-[#1b1740]/35'}`}
            />

            {!open && (
              <div className={vertical ? 'absolute inset-0 flex items-center justify-between px-5' : 'absolute inset-x-0 bottom-5 flex flex-col items-center gap-3'}>
                {vertical ? (
                  <>
                    <span className="font-display text-lg font-bold drop-shadow">{p.title}</span>
                    <Icon className="text-lg" />
                  </>
                ) : (
                  <>
                    <Icon className="text-lg" />
                    <span className="rotate-180 whitespace-nowrap font-display text-base font-bold drop-shadow [writing-mode:vertical-rl]">{p.title}</span>
                  </>
                )}
              </div>
            )}

            <motion.div
              initial={false}
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : 14 }}
              transition={{ duration: 0.35, delay: open ? 0.12 : 0 }}
              className={`absolute inset-x-0 bottom-0 p-5 sm:p-7 ${open ? '' : 'pointer-events-none'}`}
            >
              <Icon className="mb-3 text-xl text-white" />
              <h3 className="font-display text-xl font-bold sm:text-2xl">{p.title}</h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base">{p.text}</p>
            </motion.div>
          </motion.article>
        )
      })}
    </div>
  )
}
