import assert from "node:assert/strict";
import { test } from "node:test";

import { processSteps, values } from "../src/content/process.ts";
import { findService, serviceGroups, services, servicesOf } from "../src/content/services.ts";

test("every service has a unique, URL-safe slug", () => {
  const slugs = services.map((service) => service.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("every service is complete enough to render its page", () => {
  for (const service of services) {
    assert.ok(service.summary.length >= 40, `${service.slug}: summary`);
    assert.ok(service.scope.length >= 3, `${service.slug}: scope`);
    assert.ok(service.suitedFor.length >= 2, `${service.slug}: suitedFor`);
  }
});

test("every group has services and every service belongs to a known group", () => {
  const groups = new Set(serviceGroups.map((group) => group.id));
  for (const group of serviceGroups) assert.ok(servicesOf(group.id).length > 0, group.id);
  for (const service of services) assert.ok(groups.has(service.group), service.slug);
});

test("a service is found by its slug, an unknown slug is not", () => {
  assert.equal(findService("graffitireinigung")?.name, "Graffitireinigung");
  assert.equal(findService("gibt-es-nicht"), undefined);
});

test("process and values keep their agreed size", () => {
  assert.equal(processSteps.length, 4);
  assert.equal(values.length, 5);
});
