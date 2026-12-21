import { registerEveVaultWebWallet } from '@evefrontier/dapp-kit'
import { createDAppKit } from '@mysten/dapp-kit-react'
import { createSuiClient, NETWORKS } from './networks'

export const dAppKit = createDAppKit({
  networks: NETWORKS,
  defaultNetwork: 'testnet',
  createClient: createSuiClient,
  // Without the EVE Vault extension, Connect opens EVE Vault's web wallet
  // (VITE_EVE_VAULT_WEB_ORIGIN, or the vault of ?tenant='s tier) instead of Slush.
  slushWalletConfig: null,
  walletInitializers: [
    {
      id: 'eve-vault-web',
      initialize: () => ({
        unregister: registerEveVaultWebWallet().unregister,
      }),
    },
  ],
})
