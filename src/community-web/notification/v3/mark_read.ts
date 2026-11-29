import { request } from "src/request";
import { ApiResponse, MongoDBId } from "src/types/api";
import { NotificationV3Filter, NotificationV3Group } from "./page";

export const url = "https://community-web.ccw.site/notification/v3/mark_read";

/**
 * 标记已读的分组
 * - 全标：传 "ALL"，同时省略 ids 与 filter
 * - 只标特定：传具体分组，配合 ids 与 filter="ALL"
 */
export type NotificationV3MarkReadGroup = "ALL" | NotificationV3Group;

export type Req = {
  /** 全标传 "ALL"；只标特定传具体分组 */
  group: NotificationV3MarkReadGroup;
  /** 只标特定时传 "ALL"，全标时省略 */
  filter?: NotificationV3Filter;
  /** 来自 getNotificationV3Page 或 getNotificationV3Summary 的令牌 */
  readToken: string;
  /** 只标特定时传消息 id 列表，全标时省略 */
  ids?: MongoDBId[];
};

export type Res = {
  /** 需要重试的等待毫秒数，0 表示无需重试 */
  retryAfterMs: number;
  /** 本次标记为已读的消息数 */
  changedCount: number;
  /** 分组摘要是否需要刷新 */
  summaryInvalidated: boolean;
  /** 是否全部完成 */
  completed: boolean;
};

/**
 * 标记 v3 消息为已读
 *
 * 两种用法：
 * - 全标：group="ALL"，省略 ids
 * - 只标特定：group=具体分组，传 ids，filter="ALL"
 *
 * @param {NotificationV3MarkReadGroup} group 全标传 "ALL"，只标特定传具体分组
 * @param {string} readToken 已读令牌
 * @param {MongoDBId[]} [ids] 只标特定时传消息 id，全标时省略
 * @param {NotificationV3Filter} [filter] 只标特定时传 "ALL"，全标时不发送
 * @returns {Promise<Res>} 标记结果
 */
export async function markNotificationV3Read(
  group: NotificationV3MarkReadGroup,
  readToken: string,
  ids?: MongoDBId[],
  filter: NotificationV3Filter = "ALL",
): Promise<Res> {
  const req: Req = { group, readToken };
  if (ids !== undefined) {
    req.ids = ids;
    req.filter = filter;
  }
  return await request
    .post<ApiResponse<Res>>(url, req)
    .then((res) => res.data.body);
}
