package main

import (
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
)

// The server runs from the checkout root, so the test does too: these are
// real paths that exist on disk next to the site files.
func TestSiteHandlerServesOnlySiteFiles(t *testing.T) {
	srv := httptest.NewServer(siteHandler("."))
	defer srv.Close()

	// Do not follow redirects: a 301 to somewhere is not a 200.
	client := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error {
		return http.ErrUseLastResponse
	}}

	cases := []struct {
		path string
		want int
	}{
		{"/", 200},
		{"/styles.css", 200},
		{"/app.js", 200},
		{"/commits.js", 200},
		{"/index.html", 301}, // stdlib canonicalises it to "/"

		{"/.git/config", 404},
		{"/.git/HEAD", 404},
		{"/.git/", 404},
		{"/.gitignore", 404},
		{"/.githooks/pre-commit", 404},
		{"/main.go", 404},
		{"/go.mod", 404},
		{"/README.md", 404},
		{"/AGENTS.md", 404},
		{"/pull", 404},
		{"/tools/", 404},
		{"/tools/commitlog.py", 404},
		{"/scripts/scan.sh", 404},
		{"/deploy/war365-scan.env.example", 404},
		{"/bin/war365", 404},
		{"/.war365.log", 404},
		{"/.war365.pid", 404},
		{"/test/", 404},
		{"/styles.css/", 404},
		{"/STYLES.CSS", 404},
		{"/%2egit/config", 404},
		{"/.git%2fconfig", 404},
		{"//.git/config", 404},
		{"/x/../.git/config", 404},
	}
	for _, c := range cases {
		res, err := client.Get(srv.URL + c.path)
		if err != nil {
			t.Fatalf("GET %s: %v", c.path, err)
		}
		res.Body.Close()
		if res.StatusCode != c.want {
			t.Errorf("GET %s = %d, want %d", c.path, res.StatusCode, c.want)
		}
	}

	res, err := client.Post(srv.URL+"/", "text/plain", nil)
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	if res.StatusCode != http.StatusMethodNotAllowed {
		t.Errorf("POST / = %d, want 405", res.StatusCode)
	}
}

// Every local file the page asks for has to be on the list, or the site
// ships broken.
func TestPageAssetsAreListed(t *testing.T) {
	for name := range siteFiles {
		if _, err := os.Stat(name); err != nil {
			t.Errorf("siteFiles lists %s, which is not in the checkout: %v", name, err)
		}
	}
}
