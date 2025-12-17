import { describe, it } from 'vitest'
import * as fc from 'fast-check'

describe('Property-based testing setup verification', () => {
  it('verifies fast-check is working correctly', () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), (a, b) => {
        // Commutative property of addition
        return a + b === b + a
      }),
      { numRuns: 100 }
    )
  })
})
