# AWS Static Website Hosting

| Field | Details |
|---|---|
| Intern ID | CIS1163 |
| Full Name | Mahesh Vasant Ganorkar |
| No. of Weeks | 16 Weeks |
| Project Name | AWS Static Website Hosting |
| Project Scope | Hosting a static website (HTML, CSS, JavaScript) on Amazon S3 using S3 static website hosting and a public-read bucket policy |
| Domain | Cloud Computing |
| Internship Period | 05 December 2026 - 27 March 2027 |
| Organization | Codtech IT Solutions Private Limited |

---

## Overview

This project hosts a simple responsive website on **Amazon S3** without using any server. The website files (HTML, CSS, JavaScript) are stored in an S3 bucket, static website hosting is enabled, and a bucket policy allows visitors to read the files. The site includes a home page, a custom error page and a button that uses JavaScript.

## Architecture

```
User (Browser)  --HTTP-->  Amazon S3 Website Endpoint  -->  S3 Bucket
                                                            (index.html, error.html, css/, js/)
```

![Architecture](docs/architecture-diagram.png)

## AWS Services Used

- Amazon S3 (bucket and object storage)
- S3 Static Website Hosting
- Bucket Policy (access control)

## Folder Structure

```
aws-static-website-hosting/
├── README.md
├── website/
│   ├── index.html
│   ├── error.html
│   ├── css/style.css
│   └── js/script.js
├── policies/
│   └── bucket-policy-public.json
├── screenshots/
├── docs/
│   ├── architecture-diagram.png
│   └── Project-Documentation.pdf
└── output/
    ├── final-output-desktop.png
    └── final-output-mobile.png
```

## Implementation Steps

1. **Created the website locally** with `index.html`, `error.html`, `css/style.css` and `js/script.js`, and tested it in the browser.
2. **Created an S3 bucket** in the Asia Pacific (Mumbai) `ap-south-1` region with a globally unique name.
3. **Uploaded the website files** to the bucket root.
4. **Enabled static website hosting** with index document `index.html` and error document `error.html`.
5. **Turned off Block Public Access** for the bucket.
6. **Added a bucket policy** that allows public read access (`s3:GetObject`).
7. **Tested the website** using the S3 website endpoint, the error page and the mobile view.

### Bucket Policy

Replace `YOUR-BUCKET-NAME` with the real bucket name:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

## Run Locally

```bash
# Clone the repository
git clone https://github.com/mahesh102005/aws-static-website-hosting.git
cd aws-static-website-hosting/website

# Open index.html in a browser, or run a local server
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Screenshots

| Step | Screenshot |
|---|---|
| Local test | ![Local test](screenshots/00-local-test.png) |
| Bucket created | ![Bucket](screenshots/01-s3-bucket-created.png) |
| Files uploaded | ![Files](screenshots/02-files-uploaded.png) |
| Static hosting enabled | ![Hosting](screenshots/03-static-hosting-enabled.png) |
| Block public access off | ![Block access](screenshots/04-block-public-access.png) |
| Bucket policy | ![Policy](screenshots/05-bucket-policy.png) |
| Website live | ![Live](screenshots/06-s3-website-live.png) |
| Error page | ![Error](screenshots/07-error-page.png) |
| Mobile view | ![Mobile](screenshots/08-mobile-view.png) |

## Output

![Desktop Output](output/final-output-desktop.png)
![Mobile Output](output/final-output-mobile.png)

## Challenges and Solutions

| Challenge | Solution |
|---|---|
| 403 Forbidden on the website link | Turned off Block Public Access and added the public-read bucket policy |
| CloudFront could not be created: "Your account must be verified before you can add new CloudFront resources" | This is a check on new AWS accounts. The project was completed with S3 hosting, and CloudFront is listed as future scope |
| Old content showing after editing | Hard refresh with Ctrl + Shift + R |

## Limitations

- S3 website endpoints support **HTTP only** (no HTTPS).
- The bucket is public by design, so only website files should be stored in it.
- Only static content is supported (no backend or database).

## Future Scope

- Amazon CloudFront for HTTPS and faster delivery, with Origin Access Control
- Custom domain using Amazon Route 53 and AWS Certificate Manager
- CI/CD with GitHub Actions
- AWS WAF for extra protection

## Documentation

Full project documentation: [docs/Project-Documentation.pdf](docs/Project-Documentation.pdf)

## Conclusion and Learnings

This project showed how to host a static website on Amazon S3 without managing a server. I learned about S3 buckets and objects, static website hosting, bucket policies, Block Public Access, and how to fix 403 errors. I also learned the limits of an S3-only setup and how CloudFront can improve it.

---

*Internship project - Codtech IT Solutions Private Limited*
