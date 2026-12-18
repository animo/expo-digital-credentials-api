import { describe, expect, it } from 'vitest'
import { withAppEntitlements } from '../ios/withEntitlements'
import type { DigitalCredentialsApiPluginOptions } from '../types'

const config = { name: 'App', slug: 'app', ios: { bundleIdentifier: 'com.example.app' } }

describe('withAppEntitlements', () => {
  it('accepts the verifiable credential types Apple allows', () => {
    expect(() =>
      withAppEntitlements(config, { ios: { verifiableCredentialTypes: ['urn:eudi:pid:1', 'urn:eudi:pid:de:1'] } })
    ).not.toThrow()
  })

  it('rejects a verifiable credential type Apple does not allow, and says which it does', () => {
    const options = {
      ios: { verifiableCredentialTypes: ['https://example.com/vct'] },
    } as unknown as DigitalCredentialsApiPluginOptions

    expect(() => withAppEntitlements(config, options)).toThrow(
      'Unsupported iOS verifiable credential type(s) https://example.com/vct. Allowed verifiable credential types are urn:eudi:pid:1, urn:eudi:pid:de:1'
    )
  })
})
