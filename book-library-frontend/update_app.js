const fs = require('fs');
const file = '/Users/herman/BookLibrary/book-library-frontend/src/App.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('import axios from')) {
    content = content.replace('import { setAuthToken }', 'import axios from "axios";\nimport { setAuthToken }');
}

content = content.replace(
    /\} catch \(err: any\) \{\s+showToast\(err\?\.response\?\.data\?\.message \|\| "Failed to add publisher", "error"\);\s+\}/,
    `} catch (err: unknown) {
              let message = "Failed to add publisher";
              if (axios.isAxiosError(err)) {
                message = err.response?.data?.message || message;
              } else if (err instanceof Error) {
                message = err.message || message;
              }
              showToast(message, "error");
            }`
);

fs.writeFileSync(file, content);