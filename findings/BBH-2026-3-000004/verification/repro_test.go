package ledger

import (
	"math"
	"testing"

	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/stretchr/testify/require"
)

func TestBBH_AddToVectorSignedUnderflowOffByOne(t *testing.T) {
	a := NewAmounts(0, 0, 0, -1)
	vect := []int64{0, 0, 0, math.MinInt64}
	overflow := a.AddToVector(vect)
	require.False(t, overflow)
	require.Equal(t, int64(math.MaxInt64), vect[3])
}

func TestBBH_NewOutputIDOffByOne(t *testing.T) {
	txid := base.RandomTransactionID(false, 1, base.T(10, 1))
	require.Equal(t, 2, txid.NumProducedOutputs())
	oid, err := base.NewOutputID(txid, 2)
	require.NoError(t, err)
	require.False(t, oid.Valid())
}
