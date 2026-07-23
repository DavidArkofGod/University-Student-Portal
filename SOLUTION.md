# Practical Exercise Solution: University Student Portal

## 1. Git Repository Setup
* **Repository Name:** university-student-portal
* **Visibility:** Public/Private hosted on GitHub.
* **Initialization:** Created with a `README.md` file describing project architecture and branch strategies.

## 2. Branching Strategy & Collaboration
* **`main` Branch:** Holds stable, release-ready software. Direct commits are restricted.
* **`develop` Branch:** Acts as the primary integration branch for ongoing features.
* **Feature Branches (`feature/<feature-name>`):** Developers branch off `develop` to work on isolated features (e.g., `feature/login`, `feature/grades`).
* **Workflow:** Team members commit updates to their respective feature branches, push to GitHub, and open Pull Requests.

## 3. Process for Approving Software Changes
1. **Pull Request (PR):** Developers submit a PR from their feature branch into `develop`.
2. **Branch Protection:** Rules enforce that at least one peer or team lead reviews and approves the PR before merging.
3. **Merging:** Approved PRs are squashed and merged into `develop`.

## 4. Version 1.0 Release Plan
* **Phase 1 (Weeks 1–2):** Authentication system and basic student dashboard.
* **Phase 2 (Weeks 3–4):** Course registration and grade-viewing modules.
* **Phase 3 (Week 5):** User acceptance testing and bug fixes.
* **Phase 4 (Week 6):** Release `v1.0` tagged on GitHub.

## 5. Configuration Auditing
* **Commit History:** Every code change, author, and timestamp is tracked via Git history.
* **Security Audits:** GitHub Dependabot is enabled to scan dependencies for security vulnerabilities automatically.
