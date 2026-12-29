# Retrieval lab

**Preview chunks** · **Estimate embedding cost**

Split by whitespace. Overlap repeats words across chunks. Cost uses your estimates for tokens per word and USD per million tokens. Sample values are illustrative.

Open [tools/index.html](index.html) on GitHub, choose **Download raw file**, then open the saved file in your browser. The example loads automatically. Replace it with your own input to see the result. Processing stays in the tab.

With the example settings, the second chunk starts at word 7. Cost includes overlap and covers a single embedding pass. Adjust the sample rate to match your provider.

## Development

Open the HTML directly in a modern browser. Run `node checks.mjs` from the repository root with Node 20 or newer. No installation is required. Tests read the actual inline transformation functions from the HTML.

Input is limited to 200,000 characters. Processing is local and the tools do not save input. Use only synthetic samples in bug reports. Include your browser, steps, expected result and actual result.

The tool code is available under the MIT license.
