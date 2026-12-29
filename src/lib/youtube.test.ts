import { test } from 'node:test'
import assert from 'node:assert/strict'
import { youtubeId } from './youtube.ts'

test('지원하는 주소 형식', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=STZKGpHGW8M',
    'https://youtu.be/STZKGpHGW8M?si=abc',
    'https://youtube.com/shorts/STZKGpHGW8M',
    'https://www.youtube.com/embed/STZKGpHGW8M',
    'https://m.youtube.com/live/STZKGpHGW8M',
    'https://www.youtube.com/watch?v=STZKGpHGW8M&t=133s',
  ]) assert.equal(youtubeId(url), 'STZKGpHGW8M', url)
})

test('거절하는 주소', () => {
  for (const url of [
    'https://vimeo.com/watch?v=STZKGpHGW8M',
    'https://youtube.com.evil.test/watch?v=STZKGpHGW8M',
    'https://www.youtube.com/watch?v=short',
    'javascript:alert(1)',
    'STZKGpHGW8M',
  ]) assert.equal(youtubeId(url), null, url)
})
