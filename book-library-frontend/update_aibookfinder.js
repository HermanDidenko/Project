const fs = require('fs');
const file = '/Users/herman/BookLibrary/book-library-frontend/src/components/AiBookFinder.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('import axios from')) {
    content = content.replace('import { searchFreeBooks }', 'import axios from "axios";\nimport { searchFreeBooks }');
}

content = content.replace(
    /const getErrorMessage = \(err: any\) => \{\s+return \(\s+err\?\.response\?\.data\?\.error\?\.message \|\|\s+err\?\.response\?\.data\?\.error \|\|\s+err\?\.response\?\.data\?\.message \|\|\s+err\?\.message \|\|\s+"AI request failed"\s+\);\s+\};/,
    `const getErrorMessage = (err: unknown) => {
    if (axios.isAxiosError(err)) {
      return (
        err.response?.data?.error?.message ||
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "AI request failed"
      );
    }
    if (err instanceof Error) {
      return err.message;
    }
    return "AI request failed";
  };`
);

content = content.replace(/catch \(err\) {\s+console\.error\("Free search error"/, 'catch (err: unknown) {\n      console.error("Free search error"');
content = content.replace(/catch \(err\) {\s+console\.error\("Buy search error"/, 'catch (err: unknown) {\n      console.error("Buy search error"');

content = content.replace(
    /\} catch \(err: any\) \{\s+console\.error\("Add to library error", err\);\s+alert\(err\?\.response\?\.data\?\.title \|\| "Failed to add book"\);\s+return false;\s+\}/,
    `} catch (err: unknown) {
      console.error("Add to library error", err);
      let message = "Failed to add book";
      if (axios.isAxiosError(err)) {
        message = err.response?.data?.title || message;
      } else if (err instanceof Error) {
        message = err.message || message;
      }
      alert(message);
      return false;
    }`
);

fs.writeFileSync(file, content);