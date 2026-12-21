package ledger

import (
	"testing"

	"github.com/lunfardo314/easyfl/tuples"
	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/stretchr/testify/require"
)

func TestBBH_StemLockAllowsEmptyIndexValues(t *testing.T) {
	InitWithTestingLedgerData()
	lib := L(base.MaxSlot)
	stem := &StemLock{PredecessorOutputID: base.GenesisStemOutputID()}
	emptyIndexValues := tuples.MakeTupleFromDataElements().Bytes()

	lock, err := LockFromOutputElementsWithLib(emptyIndexValues, stem.Bytes(), lib)
	require.NoError(t, err)
	_, isStem := lock.(*StemLock)
	require.True(t, isStem)
}
