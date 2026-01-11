ENV['BUNDLE_GEMFILE'] ||= File.expand_path('../Gemfile', __dir__)

# Fix for logger compatibility - require standard library logger before Rails
require 'logger'

# Define Logger constant for ActiveSupport compatibility
unless defined?(ActiveSupport::LoggerThreadSafeLevel::Logger)
  module ActiveSupport
    module LoggerThreadSafeLevel
      Logger = ::Logger
    end
  end
end

require "bundler/setup" # Set up gems listed in the Gemfile.
