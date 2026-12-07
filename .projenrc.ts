const { AwsCdkConstructLibrary } = require('projen/lib/awscdk');
const { NpmAccess } = require('projen/lib/javascript');
const CDK_VERSION = '2.207.0';
const project = new AwsCdkConstructLibrary({
  author: 'Bharat Parmar',
  authorAddress: 'bharat.parmar@smallcase.com',
  cdkVersion: `${CDK_VERSION}`,
  cdkVersionPinning: false,
  constructsVersion: '10.0.5',
  constructsVersionPinning: false,
  releaseWorkflow: true,
  defaultReleaseBranch: 'master',
  release: true,
  packageName: '@smallcase/cdk-rds-module',
  name: '@smallcase/cdk-rds-module',
  jsiiVersion: '~5.8.0',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/smallcase/cdk-rds-module',
  devDeps: [
    `aws-cdk-lib@${CDK_VERSION}`,
  ],
  peerDeps: [
    `aws-cdk-lib@${CDK_VERSION}`,
  ],
  npmAccess: NpmAccess.PUBLIC,
  releaseToNpm: true,
  depsUpgradeOptions: {
    workflow: false,
  },
  githubOptions: {
    pullRequestLintOptions: {
      runsOn: 'ubuntu-latest',
    },
  },
  // publishToPypi: {
  //   distName: 'cdk-rds-module',
  //   module: 'cdk_rds_module',
  // },
  // publishToGo: {
  //   gitUserName: 'sc-infra-bot',
  //   gitUserEmail: 'infra@smallcase.com',
  //   moduleName: 'github.com/smallcase/cdk-rds-module-go',
  // },
  releaseEveryCommit: true,
  licensed: true, /* Indicates if a license should be added. */
  dependabot: false, /* Include dependabot configuration. */
  mergify: false, /* Adds mergify configuration. */
  pullRequestTemplate: true, /* Include a GitHub pull request template. */
  // deps: [],                /* Runtime dependencies of this module. */
  // description: undefined,  /* The description is just a string that helps people understand the purpose of the package. */
  // devDeps: [],             /* Build dependencies for this module. */
  // packageName: undefined,  /* The "name" in package.json. */
});
// Pin GitHub Actions to commit SHAs (org GitHub Actions security rollout).
// projen writes these into every generated workflow.
const ACTION_PINS = {
  'actions/checkout': 'd23441a48e516b6c34aea4fa41551a30e30af803', // v6.1.0
  'actions/download-artifact': '37930b1c2abaa49bbe596cd826c3c89aef350131', // v7.0.0
  'actions/setup-node': '249970729cb0ef3589644e2896645e5dc5ba9c38', // v6.5.0
  'actions/upload-artifact': 'b7c566a772e6b6bfb58ed0dc250532a479d7789f', // v6.0.0
  'amannn/action-semantic-pull-request': '2252a14e810aa9b85c2d560bd7070c802206ecf6', // v6.1.2
};
for (const [action, sha] of Object.entries(ACTION_PINS)) {
  project.github?.actions.set(action, `${action}@${sha}`);
}

// GitHub blocks `pull_request_target` on public repositories by default, so run the
// PR title lint on `pull_request` instead (it only reads the PR title).
const prLint = project.github?.tryFindWorkflow('pull-request-lint')?.file;
prLint?.addOverride('on.pull_request', {
  types: ['labeled', 'opened', 'synchronize', 'reopened', 'ready_for_review', 'edited'],
});
prLint?.addDeletionOverride('on.pull_request_target');

project.synth();