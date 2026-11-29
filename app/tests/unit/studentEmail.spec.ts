import { describe, expect, it } from 'vitest'

import { isAllowedEmail, parseAllowedDomains, parseStudentEmail } from '../../src/lib/studentEmail'

describe('UCSC student emails', () => {
  it('reads batch, degree and index from a student email', () => {
    expect(parseStudentEmail('2024is105@stu.ucsc.cmb.ac.lk')).toEqual({ batch: 2024, degree: 'IS', indexNo: '2024is105' })
    expect(parseStudentEmail(' 2023CS7@STU.UCSC.CMB.AC.LK ')).toEqual({ batch: 2023, degree: 'CS', indexNo: '2023cs7' })
  })

  it('ignores non-student emails', () => {
    expect(parseStudentEmail('pahasara@ucsc.cmb.ac.lk')).toBeNull()
    expect(parseStudentEmail('2024is105@gmail.com')).toBeNull()
    expect(parseStudentEmail(null)).toBeNull()
  })

  it('only allows configured UCSC domains', () => {
    const domains = parseAllowedDomains('stu.ucsc.cmb.ac.lk, ucsc.cmb.ac.lk')
    expect(isAllowedEmail('2024is105@stu.ucsc.cmb.ac.lk', domains)).toBe(true)
    expect(isAllowedEmail('staff@ucsc.cmb.ac.lk', domains)).toBe(true)
    expect(isAllowedEmail('someone@gmail.com', domains)).toBe(false)
    expect(isAllowedEmail('x@evil-stu.ucsc.cmb.ac.lk', domains)).toBe(false)
    expect(isAllowedEmail('no-at-sign', domains)).toBe(false)
  })

  it('falls back to UCSC domains when the setting is empty', () => {
    expect(parseAllowedDomains('')).toEqual(['stu.ucsc.cmb.ac.lk', 'ucsc.cmb.ac.lk'])
  })
})
