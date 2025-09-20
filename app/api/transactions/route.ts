import { NextRequest, NextResponse } from 'next/server'
import { Transaction } from '@/types'

// Mock data - in a real app, this would come from a database
const mockTransactions: Transaction[] = [
  {
    txId: '1',
    fromFid: 1001,
    toFid: 1,
    amount: 0.01,
    type: 'tip',
    timestamp: new Date('2024-01-20T10:00:00Z'),
  },
  {
    txId: '2',
    fromFid: 1002,
    toFid: 2,
    amount: 5,
    type: 'subscription',
    timestamp: new Date('2024-01-19T15:30:00Z'),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userFid = searchParams.get('userFid')
    const type = searchParams.get('type')
    const limit = parseInt(searchParams.get('limit') || '10')

    let filteredTransactions = mockTransactions

    if (userFid) {
      const fid = parseInt(userFid)
      filteredTransactions = filteredTransactions.filter(
        tx => tx.fromFid === fid || tx.toFid === fid
      )
    }

    if (type) {
      filteredTransactions = filteredTransactions.filter(tx => tx.type === type)
    }

    // Sort by timestamp (newest first) and limit
    filteredTransactions = filteredTransactions
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit)

    return NextResponse.json({
      success: true,
      data: filteredTransactions,
    })
  } catch (error) {
    console.error('Error fetching transactions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fromFid, toFid, amount, type, trackId, tierId } = body

    // Validate required fields
    if (!fromFid || !toFid || !amount || !type) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate transaction type
    if (!['tip', 'subscription', 'purchase'].includes(type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid transaction type' },
        { status: 400 }
      )
    }

    // Create new transaction
    const newTransaction: Transaction = {
      txId: Date.now().toString(),
      fromFid,
      toFid,
      amount: parseFloat(amount),
      type,
      timestamp: new Date(),
    }

    // Add optional fields
    if (trackId) newTransaction.trackId = trackId
    if (tierId) newTransaction.tierId = tierId

    // In a real app, this would:
    // 1. Validate the transaction on the blockchain
    // 2. Save to database
    // 3. Update user balances
    mockTransactions.push(newTransaction)

    return NextResponse.json({
      success: true,
      data: newTransaction,
    })
  } catch (error) {
    console.error('Error creating transaction:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}

