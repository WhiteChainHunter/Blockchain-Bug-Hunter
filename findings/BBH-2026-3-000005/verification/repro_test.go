package tippool

import (
	"testing"

	"github.com/lunfardo314/proxima/core/vertex"
	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/stretchr/testify/require"
)

func TestBBH_UpdateLatestSequencerDataOverwritesLastBranchTxID(t *testing.T) {
	tips := &SequencerTips{
		latestSequencerData: make(map[base.ChainID]LatestSequencerTipData),
	}
	seqID := base.RandomChainID()
	branchTxID := base.RandomTransactionID(true, 2, base.T(10, 0))
	nonBranchTxID := base.RandomTransactionID(true, 2, base.T(10, 12))
	require.True(t, branchTxID.IsBranchTransaction())
	require.True(t, nonBranchTxID.IsSequencerTransaction())
	require.False(t, nonBranchTxID.IsBranchTransaction())

	tips.updateLatestSequencerData(vertex.WrapTxID(branchTxID), seqID)
	require.Equal(t, branchTxID, *tips.latestSequencerData[seqID].LastBranchTxID)

	tips.updateLatestSequencerData(vertex.WrapTxID(nonBranchTxID), seqID)
	got := *tips.latestSequencerData[seqID].LastBranchTxID
	require.Equal(t, nonBranchTxID, got)
}
