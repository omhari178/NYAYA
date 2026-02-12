# Quick Start Guide - NyayaAI

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Installation Steps

### Option 1: Using the setup script (Windows)
```bash
# Double-click setup.bat or run:
setup.bat
```

### Option 2: Manual installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## First Run

1. After running `npm run dev`, open your browser to:
   ```
   http://localhost:5173
   ```

2. You should see the NyayaAI home page with:
   - Hero section
   - "Start Legal Consultation" button
   - Feature grid

## Testing the Application

### Home Page
- Click "Start Legal Consultation" → Should navigate to Chat page

### Chat Page
- Click any topic in the sidebar → Sends a message
- Type a question in the input box → Sends user message
- Wait 1 second → Receives AI response with LawCard

### Demo Page
- Click any scenario button → Shows pre-built response
- All 3 scenarios have complete LawCard data

### About Page
- View mission, vision, and disclaimer information

## Project Structure Quick Reference

```
src/
├── components/     # Reusable UI components
├── pages/          # Page-level components
├── App.jsx         # Main app with routing
├── main.jsx        # React entry point
└── index.css       # Global styles
```

## Customization Tips

### Change Colors
Edit `src/index.css` and modify CSS variables:
```css
:root {
  --primary-blue: #1e3a8a;
  --gold: #f59e0b;
  /* ... */
}
```

### Add New Page
1. Create `src/pages/NewPage.jsx`
2. Create `src/pages/NewPage.css`
3. Add route in `src/App.jsx`:
   ```javascript
   <Route path="/new" element={<NewPage />} />
   ```
4. Add link in `src/components/Navbar.jsx`

### Modify Chat Responses
Edit the `handleSend` function in `src/pages/Chat.jsx`:
```javascript
const aiResponse = {
  type: 'ai',
  data: {
    section: 'Your section',
    explanation: 'Your explanation',
    steps: ['Step 1', 'Step 2'],
    confidence: 85
  }
}
```

## Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

Build output will be in the `dist/` folder.

## Common Issues

### Port already in use
If port 5173 is busy, Vite will automatically use the next available port.

### Module not found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Styles not loading
- Clear browser cache
- Check that CSS files are imported in components
- Verify file paths are correct

## Next Steps

1. **Backend Integration**: Connect to a real AI/RAG backend
2. **Authentication**: Add user login/signup
3. **Database**: Store chat history
4. **Multi-language**: Implement language switching
5. **FIR Generator**: Build the form and generation logic

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router](https://reactrouter.com)

## Support

For issues or questions:
1. Check COMPONENTS.md for component documentation
2. Review README.md for project overview
3. Inspect browser console for errors

---

Happy coding! 🚀
