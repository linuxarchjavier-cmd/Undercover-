# Undercover (Vercel + Redis)
1. Upload isi folder ini ke GitHub (tanpa node_modules).
2. vercel.com: Add New > Project, pilih repo, Framework Preset "Other", Deploy.
3. Buka project > Storage (atau Marketplace) > Upstash Redis > buat database dan hubungkan ke project.
4. Deployments > Redeploy, agar environment variable Redis terbaca.

Room tersimpan 6 jam sejak aktivitas terakhir. Tes: `npm test`.
