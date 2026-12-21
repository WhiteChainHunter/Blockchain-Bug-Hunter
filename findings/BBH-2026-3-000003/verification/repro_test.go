package api

import (
	"crypto/ed25519"
	"testing"

	"github.com/lunfardo314/easyfl"
	"github.com/lunfardo314/proxima/ledger"
	"github.com/lunfardo314/proxima/ledger/base"
	"github.com/lunfardo314/proxima/sequencer/seqdata"
	"github.com/stretchr/testify/require"
)

func TestBBH_ProfitCutUint16Underflow(t *testing.T) {
	ledger.InitWithTestingLedgerData()

	pub, _, err := ed25519.GenerateKey(nil)
	require.NoError(t, err)
	cc := ledger.NewChainConstraint(base.NilChainID, 0, 10, 0, 0, 0, 0)
	sd := seqdata.New().SetName("badcut")
	sd.ProfitPromille = 1001
	out := ledger.NewOutput(func(o *ledger.OutputBuilder) {
		o.WithAmounts(20_000 * base.PROX)
		o.WithLock(ledger.SigLockFromED25519PublicKey(pub))
		o.MustPushConstraint(cc.Bytes())
		o.MustPushConstraint(ledger.NewSequencerConstraint(0).Bytes())
		o.MustPushConstraint(easyfl.InlineDataBytecode(sd.Bytes()))
	})
	oid := base.MustNewOutputID(base.RandomTransactionID(true, 1, base.T(10, 0)), 0)
	owid := &ledger.OutputWithID{ID: oid, Output: out}

	cand := SequencerCandidate(base.MakeOriginChainID(oid), owid, cc)
	require.Equal(t, uint16(65535), cand.ShareLeft)
}
