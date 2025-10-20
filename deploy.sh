#!/bin/bash

# Article Management App - AWS Deployment Script
# This script builds the React app and deploys it to AWS S3 + CloudFront

set -e

echo "🚀 Starting deployment process..."

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if AWS credentials are configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured. Please run 'aws configure' first."
    exit 1
fi

# Build the React application
echo "📦 Building React application..."
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Build failed - dist directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Deploy infrastructure with CDK
echo "🏗️  Deploying AWS infrastructure..."
cd aws-cdk
npm install
npx cdk deploy --require-approval never

# Get the bucket name from CDK output
BUCKET_NAME=$(aws cloudformation describe-stacks \
    --stack-name ArticleManagementStack \
    --query 'Stacks[0].Outputs[?OutputKey==`BucketName`].OutputValue' \
    --output text)

if [ -z "$BUCKET_NAME" ]; then
    echo "❌ Failed to get bucket name from CloudFormation stack"
    exit 1
fi

echo "📁 Uploading files to S3 bucket: $BUCKET_NAME"

# Upload files to S3
cd ..
aws s3 sync dist/ s3://$BUCKET_NAME --delete

# Get CloudFront distribution ID
DISTRIBUTION_ID=$(aws cloudformation describe-stacks \
    --stack-name ArticleManagementStack \
    --query 'Stacks[0].Outputs[?OutputKey==`DistributionId`].OutputValue' \
    --output text)

if [ -z "$DISTRIBUTION_ID" ]; then
    echo "❌ Failed to get CloudFront distribution ID"
    exit 1
fi

echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
    --distribution-id $DISTRIBUTION_ID \
    --paths "/*"

# Get the website URL
WEBSITE_URL=$(aws cloudformation describe-stacks \
    --stack-name ArticleManagementStack \
    --query 'Stacks[0].Outputs[?OutputKey==`WebsiteURL`].OutputValue' \
    --output text)

echo ""
echo "🎉 Deployment completed successfully!"
echo "🌐 Website URL: $WEBSITE_URL"
echo ""
echo "📋 Deployment Summary:"
echo "   • React app built and deployed to S3"
echo "   • CloudFront distribution updated"
echo "   • Cache invalidated"
echo "   • HTTPS enabled with SSL certificate"
echo ""
echo "🔗 Your app should be available at: $WEBSITE_URL"