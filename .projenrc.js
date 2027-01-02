const { awscdk } = require('projen');
const { Stability } = require('projen/lib/cdk');
const { NodePackageManager, UpgradeDependenciesSchedule } = require('projen/lib/javascript');

const project = new awscdk.AwsCdkConstructLibrary({
  authorName: 'Stefan Freitag',
  authorEmail: 'stefan.freitag@udo.edu',
  authorOrganization: false,
  cdkVersion: '2.280.1',
  constructsVersion: '10.8.1',
  //majorVersion: 1,
  defaultReleaseBranch: 'main',
  packageManager: NodePackageManager.YARN_CLASSIC,
  description: 'Notifies on new AWS ECR scan results',
  depsUpgradeOptions: {
    workflowOptions: {
      schedule: UpgradeDependenciesSchedule.MONTHLY,
    },
  },
  repository: 'https://github.com/stefanfreitag/ecr-scan-notifier.git',
  stability: Stability.STABLE,
  keywords: ['aws', 'cdk', 'ecr', 'sns'],
  name: 'ecr-scan-notifier',
  publishToPypi: {
    module: 'ecr_scan_notifier',
    distName: 'ecr-scan-notifier',
  },
  publishToMaven: {
    javaPackage: 'io.github.stefanfreitag',
    mavenGroupId: 'io.github.stefanfreitag',
    mavenArtifactId: 'ecrScanNotifier',
  },

  publishToNuget: {
    dotNetNamespace: 'Io.Github.StefanFreitag',
    packageId: 'Io.Github.StefanFreitag.ecrscannotifier',
  },
  jsiiVersion: '~7.1.0',
  jestOptions: {
    jestVersion: '^29',
  },
  typescriptVersion: '~6.0.0',
});

const common_exclude = ['.history/', '.venv', '.idea', '__pycache__', '.coverage'];

project.gitignore.exclude(...common_exclude);
project.npmignore.exclude(...common_exclude);


project.synth();