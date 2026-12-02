# Montclair-State-Rugby-Team-Website-

## New content-management features

The admin panel now manages multiple staff/player profiles, alumni profiles, news articles, the site logo URL, and the Instagram URL. Public content is available through `/api/staff-profiles`, `/api/alumni`, `/api/news`, and `/api/site-settings`.

### Database update required

The new tables are `staff_profile`, `alumni_profile`, `news_article`, and `site_setting`. `db.create_all()` creates missing tables but does not alter existing tables. Run the application's database initialization command or restart with the existing table-creation setting enabled to create these new tables. For production deployments, use a versioned migration workflow before future schema changes.

### Images

New profile, alumni, news, and logo image fields accept HTTPS image URLs. Use durable object storage or an image host such as Cloudinary for uploaded media; Render's temporary filesystem is not durable across deploys/restarts. Existing staff photo upload endpoints remain available but continue to use the configured local upload directory.
