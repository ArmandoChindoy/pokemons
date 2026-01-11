require_relative "boot"

require "rails"
# Pick the frameworks you want:
require "active_model/railtie"
require "active_job/railtie"
# require "active_record/railtie" # Not needed - no database
# require "active_storage/engine" # Not needed - no database
require "action_controller/railtie"
# require "action_mailer/railtie" # Not needed for API-only
# require "action_mailbox/engine" # Not needed for API-only
# require "action_text/engine" # Not needed for API-only
require "action_view/railtie"
# require "action_cable/engine" # Not needed for API-only
# require "sprockets/railtie" # Not needed for API-only
require "rails/test_unit/railtie"

Bundler.require(*Rails.groups)

module Ballastlane
  class Application < Rails::Application
    config.load_defaults 6.0
    config.api_only = true
  end
end

