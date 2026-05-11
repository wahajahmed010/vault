/**
 * Copyright IBM Corp. 2026, 2025
 * SPDX-License-Identifier: BUSL-1.1
 */

import NamedPathAdapter from '../named-path';

export default class OidcProviderAdapter extends NamedPathAdapter {
  pathForType() {
    return 'identity/oidc/provider';
  }
}
