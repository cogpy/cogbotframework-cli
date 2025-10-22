/*!
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */

import {expect, test} from '@oclif/test';
import * as fs from 'fs-extra';
import * as path from 'path';
import * as os from 'os';

describe('orchestrator:opencog', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'opencog-test-'));
    process.chdir(tmpDir);
  });

  afterEach(async () => {
    if (tmpDir) {
      await fs.remove(tmpDir);
    }
  });

  test
  .stdout()
  .command(['orchestrator:opencog', '--init'])
  .it('initializes OpenCog orchestrator configuration', ctx => {
    expect(ctx.stdout).to.contain('OpenCog Hyperon orchestrator initialized successfully');
    expect(fs.existsSync('.opencog')).to.be.true;
    expect(fs.existsSync('.opencog/atomspace.scm')).to.be.true;
    expect(fs.existsSync('.opencog/cognitive.metta')).to.be.true;
    expect(fs.existsSync('.opencog/config.json')).to.be.true;
  });

  test
  .stdout()
  .command(['orchestrator:opencog', '--init'])
  .command(['orchestrator:opencog', '--autogen', '--project', 'test-bot'])
  .it('generates cognitive synergy architecture', ctx => {
    expect(ctx.stdout).to.contain('Generating cognitive synergy architecture for project: test-bot');
    expect(ctx.stdout).to.contain('Cognitive synergy architecture generated successfully');
    expect(fs.existsSync('test-bot')).to.be.true;
    expect(fs.existsSync('test-bot/cognitive-architecture.json')).to.be.true;

    const manifest = fs.readJSONSync('test-bot/cognitive-architecture.json');
    expect(manifest.project).to.equal('test-bot');
    expect(manifest.generated_by).to.equal('OpenCog Autonomous Orchestrator');
    expect(manifest.cognitive_architecture).to.exist;
    expect(manifest.cognitive_architecture.components).to.be.an('array');
    expect(manifest.cognitive_architecture.synergy_patterns).to.be.an('array');
    expect(manifest.cognitive_architecture.autonomous_features).to.exist;
  });

  test
  .stdout()
  .command(['orchestrator:opencog', '--init'])
  .command(['orchestrator:opencog', '--query', 'create dialog for greeting'])
  .it('processes natural language queries', ctx => {
    expect(ctx.stdout).to.contain('Processing OpenCog orchestrator query');
    expect(ctx.stdout).to.contain('create dialog for greeting');
    expect(ctx.stdout).to.contain('OpenCog Orchestrator Response');
    expect(ctx.stdout).to.contain('Generated dialog component architecture');
  });

  test
  .stdout()
  .command(['orchestrator:opencog', '--init'])
  .command(['orchestrator:opencog', '--synergy', '--analyze'])
  .it('analyzes cognitive synergy', ctx => {
    expect(ctx.stdout).to.contain('Analyzing cognitive synergy in current architecture');
    expect(ctx.stdout).to.contain('Cognitive Synergy Analysis Results');
    expect(ctx.stdout).to.contain('Overall Synergy Score');
    expect(ctx.stdout).to.contain('Component Analysis');
    expect(ctx.stdout).to.contain('Recommendations');
  });

  test
  .stdout()
  .command(['orchestrator:opencog', '--init'])
  .command(['orchestrator:opencog', '--synergy'])
  .it('optimizes cognitive synergy', ctx => {
    expect(ctx.stdout).to.contain('Optimizing cognitive synergy architecture');
    expect(ctx.stdout).to.contain('OpenCog Hyperon optimization algorithms');
    expect(ctx.stdout).to.contain('Cognitive Synergy Optimizations Applied');
    expect(ctx.stdout).to.contain('Optimization Results');
  });

  test
  .stderr()
  .command(['orchestrator:opencog', '--autogen'])
  .it('fails when OpenCog not initialized', ctx => {
    expect(ctx.stderr).to.contain('OpenCog not initialized');
  });

  test
  .stdout()
  .command(['orchestrator:opencog'])
  .it('shows help when no flags provided', ctx => {
    expect(ctx.stdout).to.contain('OpenCog Hyperon autonomous orchestration');
  });

  describe('AtomSpace configuration', () => {
    test
    .stdout()
    .command(['orchestrator:opencog', '--init'])
    .it('creates valid AtomSpace knowledge base', () => {
      const atomSpaceContent = fs.readFileSync('.opencog/atomspace.scm', 'utf8');
      expect(atomSpaceContent).to.contain('OpenCog AtomSpace Knowledge Base for Bot Framework');
      expect(atomSpaceContent).to.contain('define-type BotFrameworkComponent');
      expect(atomSpaceContent).to.contain('define-type CognitiveSynergy');
      expect(atomSpaceContent).to.contain('ComplementaryPair');
      expect(atomSpaceContent).to.contain('Concept "BotArchitecture"');
    });
  });

  describe('MeTTa cognitive programs', () => {
    test
    .stdout()
    .command(['orchestrator:opencog', '--init'])
    .it('creates valid MeTTa cognitive programs', () => {
      const mettaContent = fs.readFileSync('.opencog/cognitive.metta', 'utf8');
      expect(mettaContent).to.contain('MeTTa Cognitive Program for Bot Framework Orchestration');
      expect(mettaContent).to.contain('generate-synergy-architecture');
      expect(mettaContent).to.contain('analyze-component-synergies');
      expect(mettaContent).to.contain('process-orchestrator-query');
      expect(mettaContent).to.contain('synthesize-architecture');
    });
  });

  describe('Configuration management', () => {
    test
    .stdout()
    .command(['orchestrator:opencog', '--init'])
    .it('creates valid OpenCog configuration', () => {
      const config = fs.readJSONSync('.opencog/config.json');
      expect(config.version).to.equal('1.0.0');
      expect(config.opencog).to.exist;
      expect(config.opencog.hyperon).to.exist;
      expect(config.opencog.hyperon.enabled).to.be.true;
      expect(config.opencog.cognitive_synergy).to.exist;
      expect(config.opencog.autonomous_mode).to.exist;
      expect(config.opencog.autonomous_mode.enabled).to.be.false;
    });
  });
});
