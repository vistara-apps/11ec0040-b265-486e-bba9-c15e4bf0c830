import { ethers } from 'ethers'

const BASE_RPC_URL = 'https://mainnet.base.org'

export async function getProvider() {
  return new ethers.JsonRpcProvider(BASE_RPC_URL)
}

export async function sendTransaction(
  to: string,
  amount: string,
  privateKey?: string
) {
  try {
    const provider = await getProvider()

    if (!privateKey) {
      throw new Error('Private key required for transaction')
    }

    const wallet = new ethers.Wallet(privateKey, provider)
    const tx = {
      to,
      value: ethers.parseEther(amount),
    }

    const transaction = await wallet.sendTransaction(tx)
    await transaction.wait()

    return transaction.hash
  } catch (error) {
    console.error('Error sending transaction:', error)
    throw error
  }
}

export async function getBalance(address: string) {
  try {
    const provider = await getProvider()
    const balance = await provider.getBalance(address)
    return ethers.formatEther(balance)
  } catch (error) {
    console.error('Error getting balance:', error)
    return '0'
  }
}

export async function connectWallet() {
  if (typeof window !== 'undefined' && window.ethereum) {
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      return signer
    } catch (error) {
      console.error('Error connecting wallet:', error)
      return null
    }
  }
  return null
}

