package ledger

import (
	"encoding/binary"
	"encoding/hex"
	"math"
	"testing"

	"github.com/lunfardo314/easyfl/tuples"
	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/stretchr/testify/require"
)

func TestBBH_FrozenCoverageBoundSignedUnsignedSplit(t *testing.T) {
	InitWithTestingLedgerData()
	lib := L(base.MaxSlot)

	u64b := func(v uint64) []byte {
		var b [8]byte
		binary.BigEndian.PutUint64(b[:], v)
		return b[:]
	}

	const fakeFC = uint64(1_000_000_000_000)
	rawTuple := tuples.MakeTupleFromDataElements(
		u64b(20_000*base.PROX), // [0] balance
		u64b(0),                // [1] inflation
		u64b(math.MaxUint64),   // [2] bound = 0xffffffffffffffff -> -1 in Go, MaxUint64 in EasyFL
		u64b(fakeFC),           // [3] frozen coverage cell 0
	).Bytes()

	a, err := AmountsFromBytes(rawTuple)
	require.NoError(t, err)
	require.Equal(t, -1, a.FrozenCoverageBound())
	require.Equal(t, int64(0), a.FrozenCoverageAt(0))

	src := "frozenCoverageAt(0x" + hex.EncodeToString(rawTuple) + ", u64/0)"
	res, err := lib.EvalFromSource(lib.Library.NewGlobalDataNoTrace(nil), src)
	require.NoError(t, err)
	require.Equal(t, fakeFC, binary.BigEndian.Uint64(res))
}
