# Contributing to Mini CRM

We appreciate contributions to the Mini CRM project! This guide will help you get started.

## 🤝 How to Contribute

### Reporting Bugs

Before creating a bug report, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate those steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots if possible**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior and the expected behavior**
- **Explain why this enhancement would be useful**

## 💻 Development Process

### Setup Development Environment

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/mini-crm.git`
3. Add upstream: `git remote add upstream https://github.com/ORIGINAL_OWNER/mini-crm.git`
4. Create a branch: `git checkout -b feature/my-feature`
5. Follow the [Installation Guide](./INSTALLATION.md)

### Code Style

- Follow existing code patterns
- Use meaningful variable names
- Add comments for complex logic
- Use consistent indentation (2 spaces)
- Keep functions small and focused

### Testing

- Test your changes locally before submitting
- Test on different browsers if frontend changes
- Test API endpoints with different inputs
- Check for console errors

### Committing Changes

```bash
# Make your changes
git add .
git commit -m "Brief description of changes"

# Keep commits atomic and logical
git commit -m "Add feature X"
git commit -m "Fix bug in feature Y"
```

### Creating a Pull Request

1. Update your branch: `git rebase upstream/main`
2. Push to your fork: `git push origin feature/my-feature`
3. Go to GitHub and click "Create Pull Request"
4. Fill in the PR template:
   - Clear title
   - Description of changes
   - Related issues
   - Screenshots (if applicable)

### PR Requirements

- All tests passing
- Code follows style guide
- Documentation updated if needed
- Commit history is clean
- No merge conflicts

## 📋 Pull Request Template

```markdown
## Description
Brief description of what this PR does

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
How to test these changes:
1. Step 1
2. Step 2
3. Step 3

## Screenshots
If applicable, add screenshots

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code
- [ ] I have made corresponding changes to documentation
- [ ] My changes generate no new warnings
- [ ] I have tested my changes locally

## Related Issues
Closes #(issue number)
```

## 🎯 Areas for Contribution

### Backend (Node.js/Express)
- [ ] Improve error handling
- [ ] Add input validation
- [ ] Optimize database queries
- [ ] Add API documentation
- [ ] Improve security

### Frontend (React)
- [ ] Enhance UI/UX
- [ ] Add new features
- [ ] Improve performance
- [ ] Fix bugs
- [ ] Improve accessibility

### Documentation
- [ ] Improve README
- [ ] Add code examples
- [ ] Create tutorials
- [ ] Add API documentation
- [ ] Improve comments

### Testing
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Test edge cases
- [ ] Test on different browsers

## 📚 Project Structure

Understand the project structure:

```
mini-crm/
├── server/          # Node.js/Express backend
│   ├── models/      # Database schemas
│   ├── controllers/ # Business logic
│   ├── routes/      # API routes
│   └── middleware/  # Express middleware
│
├── client/          # React frontend
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   └── services/   # API integration
│   └── public/
```

## 🔍 Code Review Process

1. Maintainers review your PR
2. They may request changes
3. Address feedback and update PR
4. Once approved, PR will be merged

## 📝 Commit Message Guidelines

Good commit messages:
- Use imperative mood ("add feature" not "added feature")
- Limit first line to 72 characters
- Reference issues when relevant
- Be clear and descriptive

Examples:
```
Add lead filtering functionality
Fix null reference error in dashboard
Update installation documentation
Refactor lead controller methods
```

## 🚀 Release Process

Releases follow semantic versioning:
- MAJOR.MINOR.PATCH (e.g., 1.0.0)

## 🎓 Learning Resources

- [Git/GitHub Tutorial](https://guides.github.com/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)

## ❓ Questions?

- Check existing issues and PRs
- Review documentation
- Ask in issue comments
- Be respectful and patient

## 📋 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for your interest in contributing to Mini CRM! 🙌
