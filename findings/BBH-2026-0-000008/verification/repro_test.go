package multistate

import (
	"testing"

	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/stretchr/testify/require"
)

func TestBBH_MutationDelChainLinesPanics(t *testing.T) {
	muts := NewMutations()
	muts.InsertDelChainMutation(base.RandomChainID())
	muts.InsertDelChainMutation(base.RandomChainID())

	require.PanicsWithError(t, "assertion failed:: NewLedgerTime: invalid tick value 255", func() {
		_ = muts.Sort().Lines("  ")
	})
}
