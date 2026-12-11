# AWS Static Website Hosting Using Terraform

**Cloud & DevOps course project | Rishan B H**

This educational project provisions infrastructure for a static website using Terraform, a private Amazon S3 bucket and Amazon CloudFront. It is adapted from Day 14 of Piyush Sachdeva's Terraform AWS course, with a personalized website, safer local-state defaults and updated documentation.

## Architecture

```mermaid
flowchart LR
    U[User browser] -->|HTTPS| C[CloudFront CDN]
    C -->|Signed requests with OAC| S[Private S3 bucket]
    T[Terraform] -. provisions .-> C
    T -. provisions .-> S
```

- **S3:** Stores HTML, CSS and JavaScript; blocks all public bucket access.
- **CloudFront:** Delivers cached files via HTTPS, redirecting HTTP to HTTPS.
- **Origin Access Control (OAC):** Restricts S3 reads to the configured CloudFront distribution via a bucket policy.
- **Terraform:** Automates provisioning, asset uploads and resource cleanup.

## Project structure

```text
.
├── main.tf
├── provider.tf
├── variables.tf
├── outputs.tf
├── backend.tf.example
├── .gitignore
├── LICENSE
├── README.md
└── www/
    ├── index.html
    ├── style.css
    └── script.js
```

## Prerequisites

- Terraform 1.0 or later, AWS CLI and Git.
- Your own AWS account and credentials configured through AWS CLI or a named profile with permissions for S3 and CloudFront resources.
- An understanding of AWS charges. CloudFront and S3 usage may incur costs. Never commit access keys or Terraform state.

## Deploy to your AWS account

```bash
git clone https://github.com/Rishan18/AWS-Static-Website-Terraform.git
cd AWS-Static-Website-Terraform
aws sts get-caller-identity
terraform init
terraform fmt -check
terraform validate
terraform plan
terraform apply
terraform output -raw website_url
```

Review the plan and confirm only if you intend to create the AWS resources. Wait for CloudFront to finish deploying, then open the output URL. The default region is us-east-1; override the region with `-var="aws_region=ap-south-1"` on plan/apply/destroy if desired. Keep the same variable values throughout the lifecycle.

Terraform uses local state by default. Keep it private and retain it through cleanup. If remote state is required, first create your own private, encrypted state bucket and configure the optional backend example; never use the instructor's bucket.

## Verification

- Open the CloudFront URL over HTTPS.
- Check that the site renders and the theme button works.
- Confirm S3 Block Public Access is enabled.
- Confirm unauthenticated direct S3 object requests are denied.
- Re-run `terraform plan` to check for unintended infrastructure changes.

For website changes, edit the files in `www/` and apply again. CloudFront may serve cached assets until expiry; an invalidation can refresh them and may incur charges.

## Cleanup

From the same directory, using the same credentials, state and variables:

```bash
terraform plan -destroy
terraform destroy
terraform state list
```

Review the destruction plan before confirming. CloudFront deletion can take time. Verify that the distribution, bucket and OAC are gone in the AWS console. A separately provisioned remote-state bucket is not managed by this configuration. Do not delete state before verifying cleanup.

## Learning objectives

- Infrastructure as Code and Terraform workflow
- Secure S3 access and IAM resource policies
- CloudFront CDN, HTTPS, and caching
- Automated static asset provisioning with Terraform `for_each`
- Resource lifecycle management and cost awareness

## Status

Source code and documentation prepared for course practice. AWS deployment and live verification are pending.

## Credits and license

Adapted from [Piyush Sachdeva — Terraform Full Course AWS, Day 14](https://github.com/piyushsachdeva/Terraform-Full-Course-Aws/tree/main/lessons/day14). The original infrastructure is MIT-licensed; the original copyright notice is preserved in [LICENSE](LICENSE).
