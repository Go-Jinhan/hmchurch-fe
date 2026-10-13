// 로컬 서버 실행 후: node --test scripts/ozic-questions.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const baseUrl = process.env.OZIC_TEST_URL || 'http://127.0.0.1:3000';

test('신학 질문: 반응형 배치, 중복 없는 전환, 일시정지, 전체 질문 전달', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 379, height: 832 }, reducedMotion: 'no-preference' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    // 브라우저의 실제 애니메이션 시간은 유지하고, 질문 교체 간격만 단축한다.
    await page.addInitScript(() => {
      const interval = window.setInterval.bind(window);
      window.setInterval = (callback, delay, ...args) => interval(callback, delay === 4500 ? 1200 : delay, ...args);
    });
    await page.goto(`${baseUrl}/ozic`);
    const region = page.getByRole('region', { name: '신앙에 관한 질문' });
    const chips = region.locator('button[title]');
    await chips.first().waitFor();
    await page.waitForTimeout(700);
    const read = () => chips.evaluateAll((buttons) => buttons.map((button) => button.title));
    const advance = async () => {
      await page.waitForTimeout(2000);
    };
    let current = await read();
    assert.equal(current.length, 6);
    const seen = new Set(current);
    const originalTitle = await page.locator('h1').boundingBox();
    for (let i = 0; i < 36; i++) {
      await page.waitForFunction((previous) => {
        const buttons = [...document.querySelectorAll('section[aria-label="신앙에 관한 질문"] button[title]')];
        return buttons.length === 6 && buttons.some((button) => !previous.includes(button.title));
      }, current);
      const next = await read();
      assert.equal(new Set(next).size, 6);
      const added = next.filter((question) => !current.includes(question));
      assert.equal(added.length, 1, '매번 질문 하나만 교체');
      assert.ok(!seen.has(added[0]), '전체 목록을 소진하기 전 재등장 금지');
      seen.add(added[0]);
      current = next;
      const title = await page.locator('h1').boundingBox();
      assert.ok(Math.abs(title.y - originalTitle.y) < 1, '교체 중 제목 위치 고정');
    }
    assert.equal(seen.size, 42);

    await chips.first().hover();
    current = await read();
    await advance();
    assert.deepEqual(await read(), current, '마우스로 읽는 동안 정지');
    await page.mouse.move(0, 0);
    await chips.first().focus();
    await advance();
    assert.deepEqual(await read(), current, '키보드로 선택한 동안 정지');
    await chips.first().evaluate((button) => button.blur());
    await advance();
    assert.notDeepEqual(await read(), current, '질문 선택을 벗어나면 자동 전환 재개');
    assert.equal(await region.getByRole('button').count(), 6, '별도 전환 제어 버튼 없음');
    await chips.first().focus();
    for (const [width, height] of [[320, 700], [379, 832], [430, 932], [768, 600], [900, 640], [1024, 768], [1280, 720], [1440, 900], [379, 832]]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(700);
      const fits = await chips.evaluateAll((buttons) => buttons.every((button) => {
        const bounds = button.getBoundingClientRect();
        const area = button.closest('section').firstElementChild.getBoundingClientRect();
        return button.scrollWidth <= button.clientWidth && bounds.left >= 0 &&
          bounds.right <= innerWidth && bounds.top >= area.top - 1 && bounds.bottom <= area.bottom + 1;
      }));
      assert.ok(fits, `${width}px에서 질문 영역 넘침 없음`);
      const unclipped = await chips.evaluateAll((buttons) => buttons.every((button) => {
        const bounds = button.getBoundingClientRect();
        for (let parent = button.parentElement; parent; parent = parent.parentElement) {
          if (/auto|hidden|scroll|clip/.test(getComputedStyle(parent).overflowY)) {
            const clip = parent.getBoundingClientRect();
            if (bounds.top < clip.top - 1 || bounds.bottom > clip.bottom + 1) return false;
          }
        }
        return true;
      }));
      assert.ok(unclipped, `${width}×${height}에서 질문이 상위 영역에 잘리지 않음`);
      const expectedCount = width >= 1280 ? 9 : 6;
      assert.equal(await chips.count(), expectedCount, `${width}px 질문 개수`);
      const bounds = await chips.evaluateAll((buttons) => buttons.map((button) => {
        const r = button.getBoundingClientRect();
        return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, height: r.height };
      }));
      assert.ok(bounds.every((r) => r.height <= 31), '질문은 모두 한 줄 높이 유지');
      for (let i = 0; i < bounds.length; i++) {
        for (let j = i + 1; j < bounds.length; j++) {
          const a = bounds[i], b = bounds[j];
          assert.ok(a.right <= b.x + 1 || b.right <= a.x + 1 || a.bottom <= b.y + 1 || b.bottom <= a.y + 1, '질문끼리 겹치지 않음');
        }
      }
      if (width >= 1280) {
        assert.ok(Math.max(...bounds.map((r) => r.bottom)) - Math.min(...bounds.map((r) => r.y)) <= 184, '데스크톱 높이 유지');
      }

      const title = await page.locator('h1').boundingBox();
      assert.ok(title.y >= (width >= 768 ? 96 : 80), '제목이 헤더에 가려지지 않음');
      assert.equal(
        await page.getByRole('button', { name: /위치 및 주차 안내|주일 및 평일 예배시간|신원균 목사님 소개|교회 및 교단 소개|공식 온라인 채널 안내|연락처 및 상담/ }).count(),
        0,
        '첫 화면에 일반 질문을 표시하지 않음',
      );
    }

    let submitted;
    await page.route('**/ozic/chat', async (route) => {
      submitted = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/x-ndjson', body: '' });
    });
    const fullQuestion = await chips.first().getAttribute('title');
    const request = page.waitForRequest('**/ozic/chat');
    await chips.first().click();
    await request;
    assert.ok(JSON.stringify(submitted.messages).includes(fullQuestion), '짧은 표시 대신 전체 질문 전달');
    assert.deepEqual(errors, []);

    const reduced = await browser.newPage({ reducedMotion: 'reduce' });
    await reduced.addInitScript(() => {
      const interval = window.setInterval.bind(window);
      window.setInterval = (callback, delay, ...args) => interval(callback, delay === 4500 ? 1200 : delay, ...args);
    });
    await reduced.goto(`${baseUrl}/ozic`);
    const reducedChips = reduced.locator('section[aria-label="신앙에 관한 질문"] button[title]');
    await reducedChips.first().waitFor();
    await reduced.waitForTimeout(700);
    const staticQuestions = await reducedChips.allTextContents();
    await reduced.waitForTimeout(3000);
    assert.deepEqual(await reducedChips.allTextContents(), staticQuestions, '동작 줄이기 설정에서는 자동 교체 없음');
  } finally {
    await browser.close();
  }
});
