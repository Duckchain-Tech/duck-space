import { RATE_STEP, useScroll } from '@/hooks/home/useScroll'

import { twMerge } from 'tailwind-merge'

import SvgPlanet1 from './images/planet-1.svg'
import SvgPlanet2 from './images/planet-2.svg'
import SvgPlanet3 from './images/planet-3.svg'
import SvgPlanet4 from './images/planet-4.svg'
import SvgPlanet5 from './images/planet-5.svg'
import SvgPlanetFlag from './images/planet-flag.svg'
import SvgPlanetTrack1 from './images/planet-track-1.svg'
import SvgPlanetTrack2 from './images/planet-track-2.svg'

export default function Tons() {
  const position = useScroll()

  const rate1 = Math.min(1, (position.rate - RATE_STEP * 0.9) / RATE_STEP)
  const rate2 = Math.min(1, (position.rate - RATE_STEP * 1.2) / RATE_STEP)
  const rate3 = Math.min(1, (position.rate - RATE_STEP * 2.4) / RATE_STEP)

  return (
    <section
      className={twMerge(
        'fixed left-1/2 top-0 h-full w-full max-w-[1440px] -translate-x-1/2',
        rate1 >= 0 && rate3 < 1 ? 'z-10' : 'z-0',
      )}
    >
      <div
        className={twMerge(
          'absolute left-0 top-0 w-full px-4 text-center',
          'opacity-0',
        )}
        style={
          rate3 <= 0
            ? {
                opacity: rate1,
                top: `${70 - rate1 * 60}%`,
              }
            : {
                opacity: 1 - rate3 * 1.1,
                top: `${70 - rate1 * 60}%`,
              }
        }
      >
        <h1 className="mx-auto max-w-[750px] text-[30px] leading-none [text-shadow:0_4px_#000] md:text-[60px]">
          Simplifying On-Chain Access for Billions with AI
        </h1>
      </div>
      <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 pt-[60%]">
        <div
          className={twMerge(
            'absolute left-[13%] top-[38%] w-[18.811%]',
            'opacity-0',
            'group',
          )}
          style={
            rate3 <= 0
              ? {
                  opacity: rate2,
                  left: `${13 - (1 - rate2) * 28}%`,
                  top: `${38 + (1 - rate2) * 30}%`,
                }
              : {
                  opacity: 1 - rate3,
                  left: `${13 - rate3 * 28}%`,
                  top: `${38 + rate3 * 30}%`,
                }
          }
        >
          <SvgPlanet1 className="w-full" />
          <SvgPlanetFlag
            className={twMerge(
              'absolute left-[45%] top-[-22%] w-[38.235%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <SvgPlanetTrack1
            className={twMerge(
              'absolute left-[-33%] top-[19%] w-[162.132%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <div
            className={twMerge(
              'absolute left-[50%] top-[100%] -translate-x-1/2 transition-all duration-300',
              'w-[180%] pt-3 text-center text-[20px] leading-none',
              'opacity-0 group-hover:opacity-100',
            )}
          >
            Over 1 billion users, with massive flows of information, emotions,
            and capital.
          </div>
        </div>
        <div
          className={twMerge(
            'absolute left-[41.148%] top-[29%] w-[15.975%]',
            'opacity-0',
            'group',
          )}
          style={
            rate3 <= 0
              ? {
                  opacity: rate2,
                  left: `${41.148 - (1 - rate2) * 41.148}%`,
                  top: `${29 - (1 - rate2) * 20}%`,
                }
              : {
                  opacity: 1 - rate3,
                  left: `${41.148 - rate3 * 41.148}%`,
                  top: `${29 - rate3 * 20}%`,
                }
          }
        >
          <SvgPlanet2 className="w-full" />
          <SvgPlanetFlag
            className={twMerge(
              'absolute left-[45%] top-[-22%] w-[38.235%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <SvgPlanetTrack1
            className={twMerge(
              'absolute left-[-33%] top-[19%] w-[162.132%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <div
            className={twMerge(
              'absolute left-[50%] top-[100%] -translate-x-1/2 transition-all duration-300',
              'w-[150%] pt-3 text-center text-[20px] leading-none',
              'opacity-0 group-hover:opacity-100',
            )}
          >
            Efficiency, intelligence, and human-like interaction
          </div>
        </div>
        <div
          className={twMerge(
            'absolute left-[66%] top-[44%] w-[15.214%]',
            'opacity-0',
            'group',
          )}
          style={
            rate3 <= 0
              ? {
                  opacity: rate2,
                  left: `${66 + (1 - rate2) * 40}%`,
                  top: `${44 - (1 - rate2) * 40}%`,
                }
              : {
                  opacity: 1 - rate3,
                  left: `${66 + rate3 * 40}%`,
                  top: `${44 - rate3 * 40}%`,
                }
          }
        >
          <SvgPlanet3 className="w-full" />
          <SvgPlanetFlag
            className={twMerge(
              'absolute left-[45%] top-[-22%] w-[38.235%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <SvgPlanetTrack2
            className={twMerge(
              'absolute left-[-32%] top-[28%] w-[163.348%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <div
            className={twMerge(
              'absolute left-[50%] top-[100%] -translate-x-1/2 transition-all duration-300',
              'w-[200%] pt-3 text-center text-[20px] leading-none',
              'opacity-0 group-hover:opacity-100',
            )}
          >
            Decentralization and the tokenization of assets, knowledge, and
            behavior
          </div>
        </div>
        <div
          className={twMerge(
            'absolute left-[52%] top-[73%] w-[9.059%]',
            'opacity-0',
            'group',
          )}
          style={
            rate3 <= 0
              ? {
                  opacity: rate2,
                  left: `${52 + (1 - rate2) * 52}%`,
                  top: `${73 + (1 - rate2) * 16}%`,
                }
              : {
                  opacity: 1 - rate3,
                  left: `${52 + rate3 * 52}%`,
                  top: `${73 + rate3 * 16}%`,
                }
          }
        >
          <SvgPlanet4 className="w-full" />
          <SvgPlanetFlag
            className={twMerge(
              'absolute left-[45%] top-[-22%] w-[38.235%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <SvgPlanetTrack1
            className={twMerge(
              'absolute left-[-33%] top-[19%] w-[162.132%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          {/* <div
            className={twMerge(
              'absolute transition-all duration-300 left-[50%] top-[100%] -translate-x-1/2',
              'w-[180%] pt-3 text-center text-[20px] leading-none',
              'opacity-0 group-hover:opacity-100',
            )}
          ></div> */}
        </div>
        <div
          className={twMerge(
            'absolute left-[31.812%] top-[76%] w-[11.134%]',
            'opacity-0',
            'group',
          )}
          style={
            rate3 <= 0
              ? {
                  opacity: rate2,
                  left: `${31.812 - (1 - rate2) * 31.812}%`,
                  top: `${76 + (1 - rate2) * 40}%`,
                }
              : {
                  opacity: 1 - rate3,
                  left: `${31.812 - rate3 * 31.812}%`,
                  top: `${76 + rate3 * 40}%`,
                }
          }
        >
          <SvgPlanet5 className="w-full" />
          <SvgPlanetFlag
            className={twMerge(
              'absolute left-[45%] top-[-22%] w-[38.235%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <SvgPlanetTrack2
            className={twMerge(
              'absolute left-[-32%] top-[28%] w-[163.348%] transition-all duration-300',
              'opacity-0 group-hover:opacity-100',
            )}
          />
          <div
            className={twMerge(
              'absolute left-[50%] top-[100%] -translate-x-1/2 transition-all duration-300',
              'w-[200%] pt-3 text-center text-[20px] leading-none',
              'opacity-0 group-hover:opacity-100',
            )}
          ></div>
        </div>
      </div>
    </section>
  )
}
