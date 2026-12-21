package multistate

import (
	"testing"
	"time"

	"github.com/lunfardo314/proxima/ledger"
	"github.com/lunfardo314/unitrie/common"
)

func TestBBH_ScanStateSelfDeadlock(t *testing.T) {
	ledger.InitWithTestingLedgerData()
	store := common.NewInMemoryKVStore()
	_, root := InitStateStoreFromGlobals(store)
	rdr := MustNewReadable(store, root)

	done := make(chan struct{})
	go func() {
		_ = rdr.ScanState()
		close(done)
	}()

	select {
	case <-done:
		t.Fatal("expected Readable.ScanState() to deadlock on non-reentrant r.mutex.Lock(), but it returned")
	case <-time.After(500 * time.Millisecond):
		t.Log("CONFIRMED: Readable.ScanState() deadlocked (>500ms) re-acquiring r.mutex.Lock() inside IterateUTXOs")
	}
}
