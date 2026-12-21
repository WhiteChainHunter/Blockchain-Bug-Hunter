package server

import (
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestBBH_CheckSourceShapeCommentNestingBypass(t *testing.T) {
	depth := maxSourceNesting + 200
	commentPrefix := "// " + strings.Repeat(")", depth) + "\n"
	nested := strings.Repeat("add(u64/0,", depth) + "u64/1" + strings.Repeat(")", depth)
	src := commentPrefix + nested

	err := checkSourceShape(src)
	require.NoError(t, err)
}
